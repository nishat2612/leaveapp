const cds = require('@sap/cds');

module.exports = cds.service.impl(async function () {

    const { LeaveRequest, Employee, Lead, ApprovalHistory } = this.entities;

    // 🟢 Apply Leave
    this.on('applyLeave', async (req) => {
        // your code
    });

    // 🟢 Approve Leave
    this.on('approveLeave', async (req) => {
        // your code
    });

    // 🔴 Reject Leave
    this.on('rejectLeave', async (req) => {
        // your code
    });

}); // ⛔ SERVICE ENDS HERE


// ⏰ Auto Escalation Job (GLOBAL - OUTSIDE SERVICE)
setInterval(async () => {
    const cds = require('@sap/cds');
    const db = await cds.connect.to('db');

    const now = new Date();
    const twelveHoursAgo = new Date(now.getTime() - 12 * 60 * 60 * 1000);

    const pendingLeaves = await db.run(
        SELECT.from('leave.LeaveRequest').where({
            status: 'Pending',
            updatedAt: { '<': twelveHoursAgo }
        })
    );

    for (let leave of pendingLeaves) {
        let nextLevel = null;

        if (leave.currentLevel === 'Manager') nextLevel = 'Admin';
        else if (leave.currentLevel === 'Admin') nextLevel = 'HR';

        if (nextLevel) {
            await db.run(
                UPDATE('leave.LeaveRequest')
                    .set({ currentLevel: nextLevel })
                    .where({ ID: leave.ID })
            );

            console.log(`Escalated ${leave.ID} → ${nextLevel}`);
        }
    }
}, 60 * 60 * 1000); // every 1 hour