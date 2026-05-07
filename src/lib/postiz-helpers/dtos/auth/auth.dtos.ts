/**
 * Auth DTOs (Data Transfer Objects)
 */

export interface LoginUserDto {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface CreateOrgUserDto {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  company?: string;
  track?: string;
}

export interface ForgotPasswordDto {
  email: string;
}

export interface ForgotReturnPasswordDto {
  email: string;
  password: string;
  token: string;
}

export interface ResetPasswordDto {
  oldPassword: string;
  newPassword: string;
}

export interface ChangeEmailDto {
  email: string;
  password: string;
}

export interface UserDetailDto {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  company?: string;
  timezone?: string;
  createdAt: Date;
  updatedAt: Date;
}
