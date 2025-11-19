// backend/src/controllers/approval.controller.ts
import { Controller, Get, Post, Body } from "@nestjs/common";

@Controller("api/approvals")
export class ApprovalController {
  @Get()
  getApprovals() {
    return [
      {
        _id: "673e1234567890123456789a",
        claimId: "673e12345678901234567890",
        payrollManagerId: "673e12345678901234567891",
        status: "Confirmed",
        comments: "Looks okay to me",
        createdAt: "2025-11-16T10:00:00.000Z",
        updatedAt: "2025-11-16T10:00:00.000Z",
      },
    ];
  }

  @Post()
  createApproval(@Body() body: any) {
    console.log("[M1] Incoming approval:", body);
    return {
      success: true,
      approvalId: "673e1234567890123456789b",
      message: "Approval recorded (dummy)",
    };
  }
}
