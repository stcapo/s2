/**
 * User Factory - Generate realistic user data
 * Charset: UTF-8mb4
 */

import { faker } from '@faker-js/faker/locale/zh_CN';
import * as bcrypt from 'bcryptjs';
import { UserRole, UserStatus } from '@oqs/dto';

export interface UserFactoryOptions {
  username?: string;
  email?: string;
  password?: string;
  fullName?: string;
  role?: UserRole;
  status?: UserStatus;
}

export class UserFactory {
  /**
   * Create a single user
   */
  static create(options: UserFactoryOptions = {}): any {
    const username = options.username || faker.internet.username();
    const email = options.email || faker.internet.email();
    const password = options.password || 'password123';
    const fullName = options.fullName || faker.person.fullName();
    const role = options.role || UserRole.RESPONDENT;
    const status = options.status || UserStatus.ACTIVE;

    return {
      username,
      email,
      password,
      fullName,
      department: faker.company.department(),
      role,
      status,
      avatarUrl: faker.image.avatar(),
    };
  }

  /**
   * Create multiple users
   */
  static createMany(count: number, options: UserFactoryOptions = {}): any[] {
    return Array.from({ length: count }, () => this.create(options));
  }

  /**
   * Create admin user
   */
  static createAdmin(): any {
    return this.create({
      role: UserRole.ADMIN,
      fullName: '管理员',
    });
  }

  /**
   * Create researcher user
   */
  static createResearcher(): any {
    return this.create({
      role: UserRole.RESEARCHER,
      fullName: '研究员',
    });
  }

  /**
   * Create respondent user
   */
  static createRespondent(): any {
    return this.create({
      role: UserRole.RESPONDENT,
      fullName: '受访者',
    });
  }

  /**
   * Create guest user
   */
  static createGuest(): any {
    return this.create({
      role: UserRole.GUEST,
      fullName: '访客',
    });
  }
}

