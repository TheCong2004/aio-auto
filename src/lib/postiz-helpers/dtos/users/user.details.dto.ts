/**
 * User Details DTO
 */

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

