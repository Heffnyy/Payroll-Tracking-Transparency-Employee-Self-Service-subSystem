import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';

import { PayrollModule } from './payroll/payroll.module';
import { RecruitmentModule } from './recruitment/recruitment.module';
import { LeavesModule } from './leaves/leaves.module';
import { TimeManagementModule } from './time-management/time-management.module';
import { PerformanceModule } from './performance/performance.module';
import { EmployeeProfileModule } from './employee-profile/employee-profile.module';
import { OrganizationStructureModule } from './organization-structure/organization-structure.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRoot(process.env.MONGODB_URI as string),
    PayrollModule,
    RecruitmentModule,
    LeavesModule,
    TimeManagementModule,
    PerformanceModule,
    EmployeeProfileModule,
    OrganizationStructureModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
