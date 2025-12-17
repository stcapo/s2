# Database Schema & Charset Strategy

## CHARSET STRATEGY (Critical for Chinese Support)

### MySQL Configuration
```sql
-- Database level
CREATE DATABASE oqs_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Connection charset (in application)
SET NAMES utf8mb4;
SET CHARACTER SET utf8mb4;

-- All tables inherit utf8mb4
CREATE TABLE users (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  email VARCHAR(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  full_name VARCHAR(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### MongoDB Configuration
```javascript
// Connection string with charset
mongodb://user:pass@host:27017/oqs_db?authSource=admin&retryWrites=true

// Validation on insert (application level)
db.createCollection("responses", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      properties: {
        content: { bsonType: "string" }  // UTF-8 native
      }
    }
  }
});
```

### Application Level (NestJS)
```typescript
// TypeORM configuration
{
  type: 'mysql',
  charset: 'utf8mb4',
  collation: 'utf8mb4_unicode_ci',
  supportBigNumbers: true,
  bigNumberStrings: true
}

// Mongoose configuration
{
  useNewUrlParser: true,
  useUnifiedTopology: true,
  // UTF-8 is default in MongoDB
}
```

## MYSQL SCHEMA (Structured Data)

### User Service
```sql
-- Users table
CREATE TABLE users (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(255) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  full_name VARCHAR(255),
  avatar_url VARCHAR(500),
  status ENUM('active', 'inactive', 'suspended') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_status (status)
) ENGINE=InnoDB CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Roles table
CREATE TABLE roles (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) UNIQUE NOT NULL,
  description VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Permissions table
CREATE TABLE permissions (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) UNIQUE NOT NULL,
  resource VARCHAR(100),
  action VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- User-Role mapping
CREATE TABLE user_roles (
  user_id BIGINT NOT NULL,
  role_id INT NOT NULL,
  assigned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, role_id),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE
) ENGINE=InnoDB CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Role-Permission mapping
CREATE TABLE role_permissions (
  role_id INT NOT NULL,
  permission_id INT NOT NULL,
  PRIMARY KEY (role_id, permission_id),
  FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE,
  FOREIGN KEY (permission_id) REFERENCES permissions(id) ON DELETE CASCADE
) ENGINE=InnoDB CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### Questionnaire Service
```sql
CREATE TABLE questionnaires (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(500) NOT NULL,
  description LONGTEXT,
  creator_id BIGINT NOT NULL,
  status ENUM('draft', 'published', 'archived') DEFAULT 'draft',
  response_count INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  published_at TIMESTAMP NULL,
  FOREIGN KEY (creator_id) REFERENCES users(id),
  INDEX idx_creator (creator_id),
  INDEX idx_status (status),
  FULLTEXT INDEX ft_title_desc (title, description)
) ENGINE=InnoDB CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE questionnaire_versions (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  questionnaire_id BIGINT NOT NULL,
  version_number INT NOT NULL,
  snapshot LONGTEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (questionnaire_id) REFERENCES questionnaires(id) ON DELETE CASCADE,
  UNIQUE KEY unique_version (questionnaire_id, version_number)
) ENGINE=InnoDB CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### Response Service (Metadata)
```sql
CREATE TABLE response_metadata (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  questionnaire_id BIGINT NOT NULL,
  respondent_id BIGINT,
  ip_address VARCHAR(45),
  user_agent VARCHAR(500),
  submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  completion_time_seconds INT,
  FOREIGN KEY (questionnaire_id) REFERENCES questionnaires(id),
  FOREIGN KEY (respondent_id) REFERENCES users(id),
  INDEX idx_questionnaire (questionnaire_id),
  INDEX idx_respondent (respondent_id),
  INDEX idx_submitted (submitted_at)
) ENGINE=InnoDB CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### File Service
```sql
CREATE TABLE file_metadata (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  filename VARCHAR(500) NOT NULL,
  original_filename VARCHAR(500) NOT NULL,
  mime_type VARCHAR(100),
  file_size BIGINT,
  uploader_id BIGINT NOT NULL,
  questionnaire_id BIGINT,
  storage_path VARCHAR(1000),
  checksum VARCHAR(64),
  uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (uploader_id) REFERENCES users(id),
  FOREIGN KEY (questionnaire_id) REFERENCES questionnaires(id),
  INDEX idx_uploader (uploader_id),
  INDEX idx_questionnaire (questionnaire_id)
) ENGINE=InnoDB CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### Export Service
```sql
CREATE TABLE export_jobs (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  questionnaire_id BIGINT NOT NULL,
  requester_id BIGINT NOT NULL,
  format ENUM('excel', 'pdf', 'json', 'csv') NOT NULL,
  status ENUM('pending', 'processing', 'completed', 'failed') DEFAULT 'pending',
  file_path VARCHAR(1000),
  error_message LONGTEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  completed_at TIMESTAMP NULL,
  FOREIGN KEY (questionnaire_id) REFERENCES questionnaires(id),
  FOREIGN KEY (requester_id) REFERENCES users(id),
  INDEX idx_status (status),
  INDEX idx_created (created_at)
) ENGINE=InnoDB CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### Notification Service
```sql
CREATE TABLE notification_templates (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) UNIQUE NOT NULL,
  subject VARCHAR(500),
  body LONGTEXT NOT NULL,
  template_type ENUM('email', 'sms', 'in_app') NOT NULL,
  variables JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

## MONGODB SCHEMA (Flexible Data)

### Response Service
```javascript
db.createCollection("responses", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["questionnaire_id", "metadata_id", "answers"],
      properties: {
        _id: { bsonType: "objectId" },
        questionnaire_id: { bsonType: "long" },
        metadata_id: { bsonType: "long" },
        answers: {
          bsonType: "array",
          items: {
            bsonType: "object",
            properties: {
              question_id: { bsonType: "string" },
              question_text: { bsonType: "string" },
              answer_type: { enum: ["text", "choice", "matrix", "ranking", "file"] },
              answer_value: { bsonType: ["string", "array", "object"] }
            }
          }
        },
        created_at: { bsonType: "date" }
      }
    }
  }
});

// Indexes for performance
db.responses.createIndex({ questionnaire_id: 1, created_at: -1 });
db.responses.createIndex({ metadata_id: 1 });
```

### Analytics Service
```javascript
db.createCollection("analytics_cache", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      properties: {
        questionnaire_id: { bsonType: "long" },
        metric_type: { enum: ["response_rate", "completion_time", "demographics"] },
        data: { bsonType: "object" },
        computed_at: { bsonType: "date" },
        ttl: { bsonType: "int" }
      }
    }
  }
});

// TTL index (auto-delete after 1 hour)
db.analytics_cache.createIndex({ computed_at: 1 }, { expireAfterSeconds: 3600 });
```

### Audit Logs
```javascript
db.createCollection("audit_logs", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      properties: {
        user_id: { bsonType: "long" },
        action: { bsonType: "string" },
        resource_type: { bsonType: "string" },
        resource_id: { bsonType: "string" },
        changes: { bsonType: "object" },
        timestamp: { bsonType: "date" }
      }
    }
  }
});

db.audit_logs.createIndex({ user_id: 1, timestamp: -1 });
db.audit_logs.createIndex({ timestamp: 1 }, { expireAfterSeconds: 7776000 }); // 90 days
```

## REDIS SCHEMA (Key-Value)

```
# Session Management
session:{user_id}:{token_hash} → {user_data_json} (TTL: 24h)

# Response Counters (Real-time)
response:count:{questionnaire_id} → {count} (INCR on each response)
response:count:{questionnaire_id}:daily:{date} → {count}

# Rate Limiting
rate_limit:{ip_address}:{endpoint} → {request_count} (TTL: 1m)
rate_limit:{user_id}:{endpoint} → {request_count} (TTL: 1m)

# Notification Queue
notification:queue → [job_id_1, job_id_2, ...] (FIFO)
notification:job:{job_id} → {job_data_json}

# Hot Analytics
analytics:hot:{questionnaire_id} → {metrics_json} (TTL: 1h)

# Upload Sessions
upload:session:{session_id} → {upload_state_json} (TTL: 24h)

# JWT Blacklist
jwt:blacklist:{token_hash} → true (TTL: token_expiry)
```

## MIGRATION STRATEGY

### TypeORM Migrations (MySQL)
```bash
npm run typeorm migration:generate -- -n CreateUsersTable
npm run typeorm migration:run
```

### Mongoose Migrations (MongoDB)
```bash
npm run migrate:mongo -- --up
npm run migrate:mongo -- --down
```

### Charset Verification
```sql
-- Verify all tables use utf8mb4
SELECT TABLE_NAME, TABLE_COLLATION 
FROM INFORMATION_SCHEMA.TABLES 
WHERE TABLE_SCHEMA = 'oqs_db';

-- Should show: utf8mb4_unicode_ci for all tables
```

