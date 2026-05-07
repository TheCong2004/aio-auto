import { IsBoolean, IsEmail, IsString, IsIn } from 'class-validator';

export class AddTeamMemberDto {
  @IsEmail()
  email!: string;

  @IsString()
  @IsIn(['USER', 'ADMIN'])
  role!: string;

  @IsBoolean()
  sendEmail!: boolean;
}
