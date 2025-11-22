import {
  IsDateString,
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsArray,
  IsMongoId,
  IsBoolean,
  IsInt,
  Min,
  Max,
  ValidateNested,
  IsObject,
} from 'class-validator';
import { Type } from 'class-transformer';

export type EmploymentType = 'FullTime' | 'PartTime' | 'Intern' | 'Contract';
export type Gender = 'Male' | 'Female' | 'Other';
export type MaritalStatus = 'Single' | 'Married' | 'Divorced' | 'Widowed';

class EducationEntryDto {
  @IsOptional() @IsString() degree?: string;
  @IsOptional() @IsString() fieldOfStudy?: string;
  @IsOptional() @IsString() institution?: string;
  @IsOptional() @IsInt() @Min(1900) @Max(2100)
  graduationYear?: number;
}

export class CreateEmployeeDto {
  @IsString() @IsNotEmpty()
  firstName!: string;

  @IsString() @IsNotEmpty()
  lastName!: string;

  @IsEmail()
  email!: string;

  @IsOptional() @IsEnum(['Male', 'Female', 'Other'] as const)
  gender?: Gender;

  @IsOptional() @IsDateString()
  dateOfBirth?: string;

  @IsOptional() @IsEnum(['Single', 'Married', 'Divorced', 'Widowed'] as const)
  maritalStatus?: MaritalStatus;

  @IsOptional() @IsString()
  nationalId?: string;

  @IsOptional() @IsString()
  bio?: string;

  @IsOptional() @IsString()
  profilePictureKey?: string;

  @IsOptional() @IsString()
  addressLine1?: string;

  @IsOptional() @IsString()
  addressLine2?: string;

  @IsOptional() @IsString()
  city?: string;

  @IsOptional() @IsString()
  state?: string;

  @IsOptional() @IsString()
  country?: string;

  @IsOptional() @IsString()
  postalCode?: string;

  @IsOptional() @IsString()
  phone?: string;

  @IsOptional() @IsString()
  workPhone?: string;

  @IsOptional() @IsEmail()
  personalEmail?: string;

  @IsEnum(['FullTime', 'PartTime', 'Intern', 'Contract'] as const)
  type!: EmploymentType;

  @IsDateString()
  hireDate!: string;

  @IsOptional() @IsDateString()
  probationEndDate?: string;

  @IsOptional() @IsMongoId()
  deptId?: string;

  @IsOptional() @IsMongoId()
  positionId?: string;

  @IsOptional() @IsMongoId()
  managerId?: string;

  @IsOptional() @IsString()
  payGradeCode?: string;

  @IsOptional() @IsString()
  bankName?: string;

  @IsOptional() @IsString()
  accountName?: string;

  @IsOptional() @IsString()
  accountNumber?: string;

  @IsOptional() @IsString()
  iban?: string;

  @IsOptional() @IsArray()
  @IsString({ each: true })
  roles?: string[];

  @IsOptional() @IsBoolean()
  isDeleted?: boolean;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => EducationEntryDto)
  education?: EducationEntryDto[];
}