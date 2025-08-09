const User = require("./User");
const Employee = require("./Employee");
const Role = require("./Role");
const Company = require("./Company");
const UserSession = require("./UserSession");
const Client = require("./Client");
const Project = require("./Project");
const Permission = require("./Permission");
const Task = require("./Task");
const Image = require("./Image");
const UserRoles = require("./UserRole");
const Attendance = require("./Attendance");
const AttendanceRequest = require("./AttendanceRequest");
const Comment = require("./comment");
const LeaveType = require("./LeaveTypes");
const EmployeeLeave = require("./EmployeeLeave");
const LeaveRequests = require("./Leave_Requests");
const EmployeeNotification = require("./EmployeeNotification");
const AdminNotification = require("./AdminNotification");
const UserProject = require("./UserProject");
// Task.belongsTo(TaskCategory);
// Task.belongsTo(TaskPriority);
// Task.belongsTo(TaskPriority);
// Task.belongsTo(TaskStatus);
// Task.belongsTo(Project);
// Task.belongsTo(Employee);
// // LogTaskHours.hasOne(Task);
// Task.hasMany(LogTaskHours);

User.hasMany(UserSession);
UserSession.belongsTo(User);

User.hasOne(Employee);
Employee.belongsTo(User);

User.belongsToMany(Role, { through: "user_roles" });
Role.belongsToMany(User, { through: "user_roles" });
User.hasMany(UserRoles);
// User.belongsTo(UserRoles)
// Role.belongsTo(UserRoles)
// UserRoles.hasMany(User) no changes observe
// UserRoles.belongsTo(User) no changes observe
// UserRoles.belongsTo(Role) no changes observe

Role.belongsToMany(Permission, { through: "role_permissions" });
Permission.belongsToMany(Role, { through: "role_permissions" });

Company.hasOne(User);
User.belongsTo(Company);

Company.hasOne(Client);
Client.belongsTo(Company);

//
User.belongsToMany(Project, { through: UserProject });
Project.belongsToMany(User, { through: UserProject });
// User.hasMany(Userproject)
// Project.hasMany(Userproject)
// Userproject.hasMany(User)
User.belongsToMany(Task, { through: "user_task" });
Task.belongsToMany(User, { through: "user_task" });

User.hasMany(Attendance);
Attendance.belongsTo(User);

User.hasMany(AttendanceRequest);
AttendanceRequest.belongsTo(User);
Task.hasMany(Comment, { foreignKey: "task_id" });
Comment.belongsTo(Task, { foreignKey: "task_id" });

User.hasMany(EmployeeLeave);
EmployeeLeave.belongsTo(User);

LeaveType.hasMany(EmployeeLeave);
EmployeeLeave.belongsTo(LeaveType);

// user , image connection
User.hasOne(Image);
Image.belongsTo(User);

LeaveType.hasMany(LeaveRequests);
LeaveRequests.belongsTo(LeaveType);

User.hasMany(LeaveRequests);
LeaveRequests.belongsTo(User);

User.hasMany(EmployeeNotification);
EmployeeNotification.belongsTo(User);

User.hasMany(AdminNotification);
AdminNotification.belongsTo(User);
