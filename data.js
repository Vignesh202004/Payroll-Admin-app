/* ============================================================
   DATA LAYER
   In-memory store seeded from employee_payroll_db.sql
   ============================================================ */

let DB = {
  Departments: [
    {dept_id:1, dept_name:'Human Resources', location:'Chennai'},
    {dept_id:2, dept_name:'Finance', location:'Chennai'},
    {dept_id:3, dept_name:'IT', location:'Bangalore'},
    {dept_id:4, dept_name:'Sales', location:'Mumbai'},
    {dept_id:5, dept_name:'Marketing', location:'Delhi'},
    {dept_id:6, dept_name:'Operations', location:'Hyderabad'}
  ],

  Designations: [
    {designation_id:1, designation_name:'Software Engineer', grade:'L2'},
    {designation_id:2, designation_name:'Senior Software Engineer', grade:'L3'},
    {designation_id:3, designation_name:'HR Executive', grade:'L1'},
    {designation_id:4, designation_name:'Finance Manager', grade:'L4'},
    {designation_id:5, designation_name:'Sales Executive', grade:'L1'},
    {designation_id:6, designation_name:'Marketing Manager', grade:'L4'},
    {designation_id:7, designation_name:'Operations Analyst', grade:'L2'},
    {designation_id:8, designation_name:'Team Lead', grade:'L4'}
  ],

  Employees: [
    {emp_id:1, emp_name:'Arun Kumar', gender:'Male', date_of_birth:'1995-04-12', date_of_joining:'2020-06-01', dept_id:3, designation_id:1, email:'arun.kumar@company.com', phone:'9876543210', address:'Chennai'},
    {emp_id:2, emp_name:'Priya Sharma', gender:'Female', date_of_birth:'1993-09-23', date_of_joining:'2019-03-15', dept_id:1, designation_id:3, email:'priya.sharma@company.com', phone:'9876543211', address:'Chennai'},
    {emp_id:3, emp_name:'Karthik Raja', gender:'Male', date_of_birth:'1990-01-05', date_of_joining:'2018-07-10', dept_id:3, designation_id:2, email:'karthik.raja@company.com', phone:'9876543212', address:'Bangalore'},
    {emp_id:4, emp_name:'Divya Lakshmi', gender:'Female', date_of_birth:'1996-11-30', date_of_joining:'2021-01-20', dept_id:2, designation_id:4, email:'divya.lakshmi@company.com', phone:'9876543213', address:'Chennai'},
    {emp_id:5, emp_name:'Sundar Vel', gender:'Male', date_of_birth:'1992-06-18', date_of_joining:'2017-05-05', dept_id:4, designation_id:5, email:'sundar.vel@company.com', phone:'9876543214', address:'Mumbai'},
    {emp_id:6, emp_name:'Meena Iyer', gender:'Female', date_of_birth:'1994-02-14', date_of_joining:'2022-08-01', dept_id:5, designation_id:6, email:'meena.iyer@company.com', phone:'9876543215', address:'Delhi'},
    {emp_id:7, emp_name:'Rajesh Babu', gender:'Male', date_of_birth:'1991-03-21', date_of_joining:'2016-09-12', dept_id:3, designation_id:2, email:'rajesh.babu@company.com', phone:'9876543216', address:'Bangalore'},
    {emp_id:8, emp_name:'Anitha Raman', gender:'Female', date_of_birth:'1995-07-08', date_of_joining:'2020-11-03', dept_id:1, designation_id:3, email:'anitha.raman@company.com', phone:'9876543217', address:'Chennai'},
    {emp_id:9, emp_name:'Vignesh Murthy', gender:'Male', date_of_birth:'1993-12-19', date_of_joining:'2019-02-25', dept_id:3, designation_id:1, email:'vignesh.murthy@company.com', phone:'9876543218', address:'Bangalore'},
    {emp_id:10, emp_name:'Deepa Nair', gender:'Female', date_of_birth:'1997-05-15', date_of_joining:'2022-01-10', dept_id:6, designation_id:7, email:'deepa.nair@company.com', phone:'9876543219', address:'Hyderabad'},
    {emp_id:11, emp_name:'Suresh Kannan', gender:'Male', date_of_birth:'1989-08-02', date_of_joining:'2015-04-18', dept_id:2, designation_id:4, email:'suresh.kannan@company.com', phone:'9876543220', address:'Chennai'},
    {emp_id:12, emp_name:'Lakshmi Narayanan', gender:'Female', date_of_birth:'1994-10-27', date_of_joining:'2021-06-22', dept_id:4, designation_id:5, email:'lakshmi.n@company.com', phone:'9876543221', address:'Mumbai'},
    {emp_id:13, emp_name:'Vijay Anand', gender:'Male', date_of_birth:'1992-02-09', date_of_joining:'2018-03-05', dept_id:5, designation_id:6, email:'vijay.anand@company.com', phone:'9876543222', address:'Delhi'},
    {emp_id:14, emp_name:'Kavitha Rajan', gender:'Female', date_of_birth:'1996-01-30', date_of_joining:'2020-09-14', dept_id:1, designation_id:3, email:'kavitha.rajan@company.com', phone:'9876543223', address:'Chennai'},
    {emp_id:15, emp_name:'Manoj Pillai', gender:'Male', date_of_birth:'1990-11-11', date_of_joining:'2017-12-01', dept_id:3, designation_id:2, email:'manoj.pillai@company.com', phone:'9876543224', address:'Bangalore'},
    {emp_id:16, emp_name:'Revathi Subramani', gender:'Female', date_of_birth:'1995-09-05', date_of_joining:'2021-08-19', dept_id:6, designation_id:7, email:'revathi.s@company.com', phone:'9876543225', address:'Hyderabad'},
    {emp_id:17, emp_name:'Senthil Kumar', gender:'Male', date_of_birth:'1991-06-23', date_of_joining:'2016-05-30', dept_id:3, designation_id:8, email:'senthil.kumar@company.com', phone:'9876543226', address:'Bangalore'},
    {emp_id:18, emp_name:'Geetha Krishnan', gender:'Female', date_of_birth:'1993-04-17', date_of_joining:'2019-10-07', dept_id:2, designation_id:4, email:'geetha.k@company.com', phone:'9876543227', address:'Chennai'},
    {emp_id:19, emp_name:'Mohan Das', gender:'Male', date_of_birth:'1994-08-29', date_of_joining:'2020-02-14', dept_id:4, designation_id:5, email:'mohan.das@company.com', phone:'9876543228', address:'Mumbai'},
    {emp_id:20, emp_name:'Swathi Venkat', gender:'Female', date_of_birth:'1992-12-03', date_of_joining:'2018-11-26', dept_id:5, designation_id:6, email:'swathi.venkat@company.com', phone:'9876543229', address:'Delhi'},
    {emp_id:21, emp_name:'Praveen Raj', gender:'Male', date_of_birth:'1996-03-14', date_of_joining:'2022-04-01', dept_id:3, designation_id:1, email:'praveen.raj@company.com', phone:'9876543230', address:'Bangalore'},
    {emp_id:22, emp_name:'Nithya Selvam', gender:'Female', date_of_birth:'1995-10-22', date_of_joining:'2021-03-09', dept_id:1, designation_id:3, email:'nithya.selvam@company.com', phone:'9876543231', address:'Chennai'},
    {emp_id:23, emp_name:'Ashok Reddy', gender:'Male', date_of_birth:'1989-05-08', date_of_joining:'2015-07-21', dept_id:6, designation_id:7, email:'ashok.reddy@company.com', phone:'9876543232', address:'Hyderabad'},
    {emp_id:24, emp_name:'Bhavana Iyer', gender:'Female', date_of_birth:'1997-01-16', date_of_joining:'2022-09-05', dept_id:4, designation_id:5, email:'bhavana.iyer@company.com', phone:'9876543233', address:'Mumbai'},
    {emp_id:25, emp_name:'Ramesh Gowda', gender:'Male', date_of_birth:'1990-07-25', date_of_joining:'2017-02-13', dept_id:3, designation_id:8, email:'ramesh.gowda@company.com', phone:'9876543234', address:'Bangalore'},
    {emp_id:26, emp_name:'Sneha Pandian', gender:'Female', date_of_birth:'1994-11-09', date_of_joining:'2020-05-28', dept_id:2, designation_id:4, email:'sneha.pandian@company.com', phone:'9876543235', address:'Chennai'},
    {emp_id:27, emp_name:'Dinesh Kumar', gender:'Male', date_of_birth:'1993-02-27', date_of_joining:'2019-08-16', dept_id:5, designation_id:6, email:'dinesh.kumar@company.com', phone:'9876543236', address:'Delhi'},
    {emp_id:28, emp_name:'Pavithra Mani', gender:'Female', date_of_birth:'1996-06-04', date_of_joining:'2021-12-12', dept_id:1, designation_id:3, email:'pavithra.mani@company.com', phone:'9876543237', address:'Chennai'},
    {emp_id:29, emp_name:'Gokul Anand', gender:'Male', date_of_birth:'1991-09-19', date_of_joining:'2016-10-03', dept_id:3, designation_id:2, email:'gokul.anand@company.com', phone:'9876543238', address:'Bangalore'},
    {emp_id:30, emp_name:'Shalini Devi', gender:'Female', date_of_birth:'1995-12-08', date_of_joining:'2020-07-07', dept_id:6, designation_id:7, email:'shalini.devi@company.com', phone:'9876543239', address:'Hyderabad'}
  ],

  Salary: [
    {salary_id:1, emp_id:1, basic_salary:40000, hra:8000, da:4000, pf_deduction:1800, other_allowance:2000, effective_date:'2026-01-01'},
    {salary_id:2, emp_id:2, basic_salary:55000, hra:11000, da:5500, pf_deduction:2500, other_allowance:3000, effective_date:'2026-01-01'},
    {salary_id:3, emp_id:3, basic_salary:60000, hra:12000, da:6000, pf_deduction:2700, other_allowance:3500, effective_date:'2026-01-01'},
    {salary_id:4, emp_id:4, basic_salary:70000, hra:14000, da:7000, pf_deduction:3200, other_allowance:4000, effective_date:'2026-01-01'},
    {salary_id:5, emp_id:5, basic_salary:35000, hra:7000, da:3500, pf_deduction:1600, other_allowance:1500, effective_date:'2026-01-01'},
    {salary_id:6, emp_id:6, basic_salary:65000, hra:13000, da:6500, pf_deduction:3000, other_allowance:3500, effective_date:'2026-01-01'},
    {salary_id:7, emp_id:7, basic_salary:58000, hra:11600, da:5800, pf_deduction:2600, other_allowance:3200, effective_date:'2026-01-01'},
    {salary_id:8, emp_id:8, basic_salary:50000, hra:10000, da:5000, pf_deduction:2300, other_allowance:2800, effective_date:'2026-01-01'},
    {salary_id:9, emp_id:9, basic_salary:42000, hra:8400, da:4200, pf_deduction:1900, other_allowance:2100, effective_date:'2026-01-01'},
    {salary_id:10, emp_id:10, basic_salary:38000, hra:7600, da:3800, pf_deduction:1700, other_allowance:1900, effective_date:'2026-01-01'},
    {salary_id:11, emp_id:11, basic_salary:72000, hra:14400, da:7200, pf_deduction:3300, other_allowance:4100, effective_date:'2026-01-01'},
    {salary_id:12, emp_id:12, basic_salary:36000, hra:7200, da:3600, pf_deduction:1650, other_allowance:1800, effective_date:'2026-01-01'},
    {salary_id:13, emp_id:13, basic_salary:67000, hra:13400, da:6700, pf_deduction:3050, other_allowance:3600, effective_date:'2026-01-01'},
    {salary_id:14, emp_id:14, basic_salary:52000, hra:10400, da:5200, pf_deduction:2400, other_allowance:2900, effective_date:'2026-01-01'},
    {salary_id:15, emp_id:15, basic_salary:59000, hra:11800, da:5900, pf_deduction:2650, other_allowance:3300, effective_date:'2026-01-01'},
    {salary_id:16, emp_id:16, basic_salary:39000, hra:7800, da:3900, pf_deduction:1750, other_allowance:2000, effective_date:'2026-01-01'},
    {salary_id:17, emp_id:17, basic_salary:75000, hra:15000, da:7500, pf_deduction:3400, other_allowance:4300, effective_date:'2026-01-01'},
    {salary_id:18, emp_id:18, basic_salary:71000, hra:14200, da:7100, pf_deduction:3250, other_allowance:4050, effective_date:'2026-01-01'},
    {salary_id:19, emp_id:19, basic_salary:37000, hra:7400, da:3700, pf_deduction:1680, other_allowance:1850, effective_date:'2026-01-01'},
    {salary_id:20, emp_id:20, basic_salary:64000, hra:12800, da:6400, pf_deduction:2950, other_allowance:3450, effective_date:'2026-01-01'},
    {salary_id:21, emp_id:21, basic_salary:41000, hra:8200, da:4100, pf_deduction:1850, other_allowance:2050, effective_date:'2026-01-01'},
    {salary_id:22, emp_id:22, basic_salary:53000, hra:10600, da:5300, pf_deduction:2450, other_allowance:2950, effective_date:'2026-01-01'},
    {salary_id:23, emp_id:23, basic_salary:76000, hra:15200, da:7600, pf_deduction:3450, other_allowance:4350, effective_date:'2026-01-01'},
    {salary_id:24, emp_id:24, basic_salary:36500, hra:7300, da:3650, pf_deduction:1660, other_allowance:1820, effective_date:'2026-01-01'},
    {salary_id:25, emp_id:25, basic_salary:73000, hra:14600, da:7300, pf_deduction:3320, other_allowance:4150, effective_date:'2026-01-01'},
    {salary_id:26, emp_id:26, basic_salary:51000, hra:10200, da:5100, pf_deduction:2350, other_allowance:2850, effective_date:'2026-01-01'},
    {salary_id:27, emp_id:27, basic_salary:63000, hra:12600, da:6300, pf_deduction:2900, other_allowance:3400, effective_date:'2026-01-01'},
    {salary_id:28, emp_id:28, basic_salary:57000, hra:11400, da:5700, pf_deduction:2550, other_allowance:3150, effective_date:'2026-01-01'},
    {salary_id:29, emp_id:29, basic_salary:43000, hra:8600, da:4300, pf_deduction:1950, other_allowance:2150, effective_date:'2026-01-01'},
    {salary_id:30, emp_id:30, basic_salary:74000, hra:14800, da:7400, pf_deduction:3380, other_allowance:4200, effective_date:'2026-01-01'}
  ],

  Attendance: (() => {
    const statuses = {
      1:['Present','Present','Leave'], 2:['Present','Absent','Present'], 3:['Present','Present','Present'],
      4:['Half-Day','Present','Present'], 5:['Present','Leave','Present'], 6:['Present','Present','Absent'],
      7:['Present','Present','Present'], 8:['Leave','Present','Present'], 9:['Present','Half-Day','Present'],
      10:['Present','Present','Leave'], 11:['Present','Present','Present'], 12:['Absent','Present','Present'],
      13:['Present','Present','Half-Day'], 14:['Present','Leave','Present'], 15:['Present','Present','Present'],
      16:['Present','Absent','Present'], 17:['Present','Present','Present'], 18:['Half-Day','Present','Leave'],
      19:['Present','Present','Present'], 20:['Present','Present','Absent'], 21:['Leave','Present','Present'],
      22:['Present','Present','Present'], 23:['Present','Half-Day','Present'], 24:['Present','Present','Leave'],
      25:['Present','Present','Present'], 26:['Absent','Present','Present'], 27:['Present','Present','Present'],
      28:['Present','Leave','Present'], 29:['Present','Present','Half-Day'], 30:['Present','Present','Present']
    };
    const dates = ['2026-06-01','2026-06-02','2026-06-03'];
    let rows = [], id = 1;
    for (let emp = 1; emp <= 30; emp++) {
      dates.forEach((d, i) => {
        rows.push({attendance_id:id++, emp_id:emp, work_date:d, status:statuses[emp][i]});
      });
    }
    return rows;
  })(),

  Payroll: [
    {payroll_id:1, emp_id:1, pay_month:'June-2026', gross_salary:54000, total_deduction:1800, net_salary:52200, payment_date:'2026-06-30', payment_status:'Paid'},
    {payroll_id:2, emp_id:2, pay_month:'June-2026', gross_salary:74500, total_deduction:2500, net_salary:72000, payment_date:'2026-06-30', payment_status:'Paid'},
    {payroll_id:3, emp_id:3, pay_month:'June-2026', gross_salary:81500, total_deduction:2700, net_salary:78800, payment_date:'2026-06-30', payment_status:'Paid'},
    {payroll_id:4, emp_id:4, pay_month:'June-2026', gross_salary:95000, total_deduction:3200, net_salary:91800, payment_date:'2026-06-30', payment_status:'Paid'},
    {payroll_id:5, emp_id:5, pay_month:'June-2026', gross_salary:47000, total_deduction:1600, net_salary:45400, payment_date:'2026-06-30', payment_status:'Paid'},
    {payroll_id:6, emp_id:6, pay_month:'June-2026', gross_salary:88000, total_deduction:3000, net_salary:85000, payment_date:'2026-06-30', payment_status:'Pending'},
    {payroll_id:7, emp_id:7, pay_month:'June-2026', gross_salary:78600, total_deduction:2600, net_salary:76000, payment_date:'2026-06-30', payment_status:'Paid'},
    {payroll_id:8, emp_id:8, pay_month:'June-2026', gross_salary:67800, total_deduction:2300, net_salary:65500, payment_date:'2026-06-30', payment_status:'Paid'},
    {payroll_id:9, emp_id:9, pay_month:'June-2026', gross_salary:56700, total_deduction:1900, net_salary:54800, payment_date:'2026-06-30', payment_status:'Pending'},
    {payroll_id:10, emp_id:10, pay_month:'June-2026', gross_salary:51300, total_deduction:1700, net_salary:49600, payment_date:'2026-06-30', payment_status:'Paid'},
    {payroll_id:11, emp_id:11, pay_month:'June-2026', gross_salary:97700, total_deduction:3300, net_salary:94400, payment_date:'2026-06-30', payment_status:'Paid'},
    {payroll_id:12, emp_id:12, pay_month:'June-2026', gross_salary:48600, total_deduction:1650, net_salary:46950, payment_date:'2026-06-30', payment_status:'Pending'},
    {payroll_id:13, emp_id:13, pay_month:'June-2026', gross_salary:90700, total_deduction:3050, net_salary:87650, payment_date:'2026-06-30', payment_status:'Paid'},
    {payroll_id:14, emp_id:14, pay_month:'June-2026', gross_salary:70500, total_deduction:2400, net_salary:68100, payment_date:'2026-06-30', payment_status:'Paid'},
    {payroll_id:15, emp_id:15, pay_month:'June-2026', gross_salary:80000, total_deduction:2650, net_salary:77350, payment_date:'2026-06-30', payment_status:'Pending'},
    {payroll_id:16, emp_id:16, pay_month:'June-2026', gross_salary:52700, total_deduction:1750, net_salary:50950, payment_date:'2026-06-30', payment_status:'Paid'},
    {payroll_id:17, emp_id:17, pay_month:'June-2026', gross_salary:101800, total_deduction:3400, net_salary:98400, payment_date:'2026-06-30', payment_status:'Paid'},
    {payroll_id:18, emp_id:18, pay_month:'June-2026', gross_salary:96350, total_deduction:3250, net_salary:93100, payment_date:'2026-06-30', payment_status:'Pending'},
    {payroll_id:19, emp_id:19, pay_month:'June-2026', gross_salary:49950, total_deduction:1680, net_salary:48270, payment_date:'2026-06-30', payment_status:'Paid'},
    {payroll_id:20, emp_id:20, pay_month:'June-2026', gross_salary:86650, total_deduction:2950, net_salary:83700, payment_date:'2026-06-30', payment_status:'Paid'},
    {payroll_id:21, emp_id:21, pay_month:'June-2026', gross_salary:55350, total_deduction:1850, net_salary:53500, payment_date:'2026-06-30', payment_status:'Pending'},
    {payroll_id:22, emp_id:22, pay_month:'June-2026', gross_salary:71850, total_deduction:2450, net_salary:69400, payment_date:'2026-06-30', payment_status:'Paid'},
    {payroll_id:23, emp_id:23, pay_month:'June-2026', gross_salary:103150, total_deduction:3450, net_salary:99700, payment_date:'2026-06-30', payment_status:'Paid'},
    {payroll_id:24, emp_id:24, pay_month:'June-2026', gross_salary:49270, total_deduction:1660, net_salary:47610, payment_date:'2026-06-30', payment_status:'Pending'},
    {payroll_id:25, emp_id:25, pay_month:'June-2026', gross_salary:99050, total_deduction:3320, net_salary:95730, payment_date:'2026-06-30', payment_status:'Paid'},
    {payroll_id:26, emp_id:26, pay_month:'June-2026', gross_salary:69150, total_deduction:2350, net_salary:66800, payment_date:'2026-06-30', payment_status:'Paid'},
    {payroll_id:27, emp_id:27, pay_month:'June-2026', gross_salary:85300, total_deduction:2900, net_salary:82400, payment_date:'2026-06-30', payment_status:'Pending'},
    {payroll_id:28, emp_id:28, pay_month:'June-2026', gross_salary:77250, total_deduction:2550, net_salary:74700, payment_date:'2026-06-30', payment_status:'Paid'},
    {payroll_id:29, emp_id:29, pay_month:'June-2026', gross_salary:58050, total_deduction:1950, net_salary:56100, payment_date:'2026-06-30', payment_status:'Paid'},
    {payroll_id:30, emp_id:30, pay_month:'June-2026', gross_salary:100400, total_deduction:3380, net_salary:97020, payment_date:'2026-06-30', payment_status:'Pending'}
  ],

  Leaves: [
    {leave_id:1, emp_id:1, leave_type:'Sick', start_date:'2026-06-03', end_date:'2026-06-03', status:'Approved'},
    {leave_id:2, emp_id:2, leave_type:'Casual', start_date:'2026-05-10', end_date:'2026-05-11', status:'Approved'},
    {leave_id:3, emp_id:5, leave_type:'Earned', start_date:'2026-06-02', end_date:'2026-06-02', status:'Approved'},
    {leave_id:4, emp_id:8, leave_type:'Sick', start_date:'2026-06-01', end_date:'2026-06-01', status:'Approved'},
    {leave_id:5, emp_id:10, leave_type:'Casual', start_date:'2026-06-03', end_date:'2026-06-03', status:'Pending'},
    {leave_id:6, emp_id:14, leave_type:'Earned', start_date:'2026-06-02', end_date:'2026-06-02', status:'Approved'},
    {leave_id:7, emp_id:18, leave_type:'Unpaid', start_date:'2026-06-03', end_date:'2026-06-04', status:'Approved'},
    {leave_id:8, emp_id:21, leave_type:'Sick', start_date:'2026-06-01', end_date:'2026-06-01', status:'Rejected'},
    {leave_id:9, emp_id:24, leave_type:'Casual', start_date:'2026-06-03', end_date:'2026-06-03', status:'Pending'},
    {leave_id:10, emp_id:28, leave_type:'Earned', start_date:'2026-06-02', end_date:'2026-06-02', status:'Approved'}
  ],

  Bonus: [
    {bonus_id:1, emp_id:2, bonus_type:'Performance', amount:10000, pay_month:'June-2026'},
    {bonus_id:2, emp_id:4, bonus_type:'Annual', amount:15000, pay_month:'June-2026'},
    {bonus_id:3, emp_id:7, bonus_type:'Performance', amount:8000, pay_month:'June-2026'},
    {bonus_id:4, emp_id:11, bonus_type:'Annual', amount:20000, pay_month:'June-2026'},
    {bonus_id:5, emp_id:13, bonus_type:'Performance', amount:9500, pay_month:'June-2026'},
    {bonus_id:6, emp_id:17, bonus_type:'Annual', amount:18000, pay_month:'June-2026'},
    {bonus_id:7, emp_id:20, bonus_type:'Performance', amount:7500, pay_month:'June-2026'},
    {bonus_id:8, emp_id:23, bonus_type:'Annual', amount:22000, pay_month:'June-2026'},
    {bonus_id:9, emp_id:25, bonus_type:'Performance', amount:11000, pay_month:'June-2026'},
    {bonus_id:10, emp_id:30, bonus_type:'Annual', amount:21000, pay_month:'June-2026'}
  ],

  Loans: [
    {loan_id:1, emp_id:3, loan_amount:200000, monthly_emi:8000, start_date:'2025-01-01', status:'Active'},
    {loan_id:2, emp_id:6, loan_amount:150000, monthly_emi:6000, start_date:'2024-06-01', status:'Active'},
    {loan_id:3, emp_id:9, loan_amount:100000, monthly_emi:4500, start_date:'2025-03-01', status:'Active'},
    {loan_id:4, emp_id:12, loan_amount:80000, monthly_emi:3500, start_date:'2025-07-01', status:'Closed'},
    {loan_id:5, emp_id:15, loan_amount:250000, monthly_emi:9500, start_date:'2024-09-01', status:'Active'},
    {loan_id:6, emp_id:19, loan_amount:60000, monthly_emi:2800, start_date:'2025-05-01', status:'Closed'},
    {loan_id:7, emp_id:22, loan_amount:180000, monthly_emi:7200, start_date:'2025-02-01', status:'Active'},
    {loan_id:8, emp_id:26, loan_amount:90000, monthly_emi:4000, start_date:'2025-08-01', status:'Active'},
    {loan_id:9, emp_id:28, loan_amount:120000, monthly_emi:5200, start_date:'2024-12-01', status:'Active'},
    {loan_id:10, emp_id:29, loan_amount:70000, monthly_emi:3100, start_date:'2025-04-01', status:'Closed'}
  ],

  Tax: [
    {tax_id:1, emp_id:1, financial_year:'2025-2026', taxable_income:540000, tax_deducted:21600},
    {tax_id:2, emp_id:2, financial_year:'2025-2026', taxable_income:745000, tax_deducted:67050},
    {tax_id:3, emp_id:3, financial_year:'2025-2026', taxable_income:815000, tax_deducted:86700},
    {tax_id:4, emp_id:4, financial_year:'2025-2026', taxable_income:950000, tax_deducted:123500},
    {tax_id:5, emp_id:5, financial_year:'2025-2026', taxable_income:470000, tax_deducted:14100},
    {tax_id:6, emp_id:6, financial_year:'2025-2026', taxable_income:880000, tax_deducted:110000},
    {tax_id:7, emp_id:7, financial_year:'2025-2026', taxable_income:786000, tax_deducted:70740},
    {tax_id:8, emp_id:8, financial_year:'2025-2026', taxable_income:678000, tax_deducted:53120},
    {tax_id:9, emp_id:9, financial_year:'2025-2026', taxable_income:567000, tax_deducted:26910},
    {tax_id:10, emp_id:10, financial_year:'2025-2026', taxable_income:513000, tax_deducted:18460},
    {tax_id:11, emp_id:11, financial_year:'2025-2026', taxable_income:977000, tax_deducted:132300},
    {tax_id:12, emp_id:12, financial_year:'2025-2026', taxable_income:486000, tax_deducted:15700},
    {tax_id:13, emp_id:13, financial_year:'2025-2026', taxable_income:907000, tax_deducted:119200},
    {tax_id:14, emp_id:14, financial_year:'2025-2026', taxable_income:705000, tax_deducted:68900},
    {tax_id:15, emp_id:15, financial_year:'2025-2026', taxable_income:800000, tax_deducted:84200},
    {tax_id:16, emp_id:16, financial_year:'2025-2026', taxable_income:527000, tax_deducted:19340},
    {tax_id:17, emp_id:17, financial_year:'2025-2026', taxable_income:1018000, tax_deducted:148600},
    {tax_id:18, emp_id:18, financial_year:'2025-2026', taxable_income:963500, tax_deducted:128400},
    {tax_id:19, emp_id:19, financial_year:'2025-2026', taxable_income:499500, tax_deducted:16110},
    {tax_id:20, emp_id:20, financial_year:'2025-2026', taxable_income:866500, tax_deducted:99320},
    {tax_id:21, emp_id:21, financial_year:'2025-2026', taxable_income:553500, tax_deducted:23260},
    {tax_id:22, emp_id:22, financial_year:'2025-2026', taxable_income:718500, tax_deducted:60480},
    {tax_id:23, emp_id:23, financial_year:'2025-2026', taxable_income:1031500, tax_deducted:153120},
    {tax_id:24, emp_id:24, financial_year:'2025-2026', taxable_income:492700, tax_deducted:15920},
    {tax_id:25, emp_id:25, financial_year:'2025-2026', taxable_income:990500, tax_deducted:136970},
    {tax_id:26, emp_id:26, financial_year:'2025-2026', taxable_income:691500, tax_deducted:56660},
    {tax_id:27, emp_id:27, financial_year:'2025-2026', taxable_income:853000, tax_deducted:95820},
    {tax_id:28, emp_id:28, financial_year:'2025-2026', taxable_income:772500, tax_deducted:75240},
    {tax_id:29, emp_id:29, financial_year:'2025-2026', taxable_income:580500, tax_deducted:27940},
    {tax_id:30, emp_id:30, financial_year:'2025-2026', taxable_income:1004000, tax_deducted:141480}
  ],

  BankDetails: (() => {
    const banks = ['State Bank of India','HDFC Bank','ICICI Bank','Axis Bank'];
    const ifscPrefix = {'State Bank of India':'SBIN','HDFC Bank':'HDFC','ICICI Bank':'ICIC','Axis Bank':'UTIB'};
    let rows = [];
    for (let emp = 1; emp <= 30; emp++) {
      const bank = banks[(emp - 1) % 4];
      const acct = '1000000' + String(emp).padStart(4, '0');
      const ifsc = ifscPrefix[bank] + '0' + String(emp).padStart(6, '0');
      rows.push({bank_id:emp, emp_id:emp, bank_name:bank, account_number:acct, ifsc_code:ifsc});
    }
    return rows;
  })(),

  Holidays: [
    {holiday_id:1, holiday_name:'Pongal', holiday_date:'2026-01-15', location:'Chennai'},
    {holiday_id:2, holiday_name:'Republic Day', holiday_date:'2026-01-26', location:'All'},
    {holiday_id:3, holiday_name:'Good Friday', holiday_date:'2026-04-03', location:'All'},
    {holiday_id:4, holiday_name:'Independence Day', holiday_date:'2026-08-15', location:'All'},
    {holiday_id:5, holiday_name:'Gandhi Jayanti', holiday_date:'2026-10-02', location:'All'},
    {holiday_id:6, holiday_name:'Diwali', holiday_date:'2026-11-08', location:'All'},
    {holiday_id:7, holiday_name:'Christmas', holiday_date:'2026-12-25', location:'All'}
  ],

  Shifts: [
    {shift_id:1, shift_name:'Morning Shift', start_time:'06:00', end_time:'14:00'},
    {shift_id:2, shift_name:'General Shift', start_time:'09:00', end_time:'18:00'},
    {shift_id:3, shift_name:'Evening Shift', start_time:'14:00', end_time:'22:00'},
    {shift_id:4, shift_name:'Night Shift', start_time:'22:00', end_time:'06:00'}
  ],

  Projects: [
    {project_id:1, project_name:'Payroll Revamp', client_name:'Internal', start_date:'2026-01-01', end_date:'2026-12-31'},
    {project_id:2, project_name:'Customer Portal', client_name:'Acme Corp', start_date:'2025-09-01', end_date:'2026-09-01'},
    {project_id:3, project_name:'Mobile Banking App', client_name:'Zenith Bank', start_date:'2025-11-01', end_date:null},
    {project_id:4, project_name:'Inventory System', client_name:'RetailPlus', start_date:'2026-02-15', end_date:'2026-08-15'},
    {project_id:5, project_name:'Marketing Analytics', client_name:'BrightAds', start_date:'2026-03-01', end_date:null}
  ],

  EmployeeProjects: [
    {emp_project_id:1, emp_id:1, project_id:3, role:'Backend Developer', allocation_pct:80},
    {emp_project_id:2, emp_id:3, project_id:2, role:'Tech Lead', allocation_pct:100},
    {emp_project_id:3, emp_id:7, project_id:3, role:'Frontend Developer', allocation_pct:60},
    {emp_project_id:4, emp_id:9, project_id:4, role:'Developer', allocation_pct:100},
    {emp_project_id:5, emp_id:11, project_id:1, role:'Finance Analyst', allocation_pct:50},
    {emp_project_id:6, emp_id:15, project_id:2, role:'QA Engineer', allocation_pct:70},
    {emp_project_id:7, emp_id:17, project_id:3, role:'Architect', allocation_pct:90},
    {emp_project_id:8, emp_id:20, project_id:5, role:'Sales Liaison', allocation_pct:40},
    {emp_project_id:9, emp_id:22, project_id:5, role:'Marketing Analyst', allocation_pct:100},
    {emp_project_id:10, emp_id:25, project_id:4, role:'Project Manager', allocation_pct:60},
    {emp_project_id:11, emp_id:27, project_id:1, role:'HR Coordinator', allocation_pct:30},
    {emp_project_id:12, emp_id:29, project_id:2, role:'Developer', allocation_pct:100}
  ]
};

/* ============================================================
   TABLE SCHEMA DEFINITIONS
   Drives form generation, table rendering, validation
   ============================================================ */

const SCHEMA = {
  Departments: {
    label:'Departments', pk:'dept_id', icon:'ti-building',
    desc:'Company departments and their locations',
    fields:[
      {key:'dept_name', label:'Department name', type:'text', required:true},
      {key:'location', label:'Location', type:'text'}
    ],
    columns:['dept_id','dept_name','location']
  },
  Designations: {
    label:'Designations', pk:'designation_id', icon:'ti-id-badge-2',
    desc:'Job titles and pay grades',
    fields:[
      {key:'designation_name', label:'Designation name', type:'text', required:true},
      {key:'grade', label:'Grade', type:'text'}
    ],
    columns:['designation_id','designation_name','grade']
  },
  Employees: {
    label:'Employees', pk:'emp_id', icon:'ti-users',
    desc:'Employee master records',
    fields:[
      {key:'emp_name', label:'Full name', type:'text', required:true},
      {key:'gender', label:'Gender', type:'select', options:['Male','Female','Other']},
      {key:'date_of_birth', label:'Date of birth', type:'date'},
      {key:'date_of_joining', label:'Date of joining', type:'date', required:true},
      {key:'dept_id', label:'Department', type:'fk', refTable:'Departments', refLabel:'dept_name'},
      {key:'designation_id', label:'Designation', type:'fk', refTable:'Designations', refLabel:'designation_name'},
      {key:'email', label:'Email', type:'email', required:true},
      {key:'phone', label:'Phone', type:'text'},
      {key:'address', label:'Address', type:'text'}
    ],
    columns:['emp_id','emp_name','dept_id','designation_id','email','phone','date_of_joining']
  },
  Salary: {
    label:'Salary', pk:'salary_id', icon:'ti-cash',
    desc:'Salary structure per employee',
    fields:[
      {key:'emp_id', label:'Employee', type:'fk', refTable:'Employees', refLabel:'emp_name', required:true},
      {key:'basic_salary', label:'Basic salary', type:'number', required:true},
      {key:'hra', label:'HRA', type:'number'},
      {key:'da', label:'DA', type:'number'},
      {key:'pf_deduction', label:'PF deduction', type:'number'},
      {key:'other_allowance', label:'Other allowance', type:'number'},
      {key:'effective_date', label:'Effective date', type:'date', required:true}
    ],
    columns:['salary_id','emp_id','basic_salary','hra','da','pf_deduction','other_allowance','effective_date']
  },
  Attendance: {
    label:'Attendance', pk:'attendance_id', icon:'ti-calendar-check',
    desc:'Daily attendance log',
    fields:[
      {key:'emp_id', label:'Employee', type:'fk', refTable:'Employees', refLabel:'emp_name', required:true},
      {key:'work_date', label:'Date', type:'date', required:true},
      {key:'status', label:'Status', type:'select', options:['Present','Absent','Leave','Half-Day'], required:true}
    ],
    columns:['attendance_id','emp_id','work_date','status']
  },
  Payroll: {
    label:'Payroll', pk:'payroll_id', icon:'ti-receipt',
    desc:'Monthly generated payroll runs',
    fields:[
      {key:'emp_id', label:'Employee', type:'fk', refTable:'Employees', refLabel:'emp_name', required:true},
      {key:'pay_month', label:'Pay month', type:'text', required:true, placeholder:'e.g. July-2026'},
      {key:'gross_salary', label:'Gross salary', type:'number'},
      {key:'total_deduction', label:'Total deduction', type:'number'},
      {key:'net_salary', label:'Net salary', type:'number'},
      {key:'payment_date', label:'Payment date', type:'date'},
      {key:'payment_status', label:'Payment status', type:'select', options:['Paid','Pending']}
    ],
    columns:['payroll_id','emp_id','pay_month','gross_salary','net_salary','payment_status']
  },
  Leaves: {
    label:'Leaves', pk:'leave_id', icon:'ti-beach',
    desc:'Leave requests',
    fields:[
      {key:'emp_id', label:'Employee', type:'fk', refTable:'Employees', refLabel:'emp_name', required:true},
      {key:'leave_type', label:'Leave type', type:'select', options:['Sick','Casual','Earned','Unpaid'], required:true},
      {key:'start_date', label:'Start date', type:'date', required:true},
      {key:'end_date', label:'End date', type:'date', required:true},
      {key:'status', label:'Status', type:'select', options:['Approved','Rejected','Pending']}
    ],
    columns:['leave_id','emp_id','leave_type','start_date','end_date','status']
  },
  Bonus: {
    label:'Bonus', pk:'bonus_id', icon:'ti-gift',
    desc:'Bonus payouts',
    fields:[
      {key:'emp_id', label:'Employee', type:'fk', refTable:'Employees', refLabel:'emp_name', required:true},
      {key:'bonus_type', label:'Bonus type', type:'text'},
      {key:'amount', label:'Amount', type:'number', required:true},
      {key:'pay_month', label:'Pay month', type:'text', placeholder:'e.g. July-2026'}
    ],
    columns:['bonus_id','emp_id','bonus_type','amount','pay_month']
  },
  Loans: {
    label:'Loans', pk:'loan_id', icon:'ti-credit-card',
    desc:'Employee loans and EMI schedules',
    fields:[
      {key:'emp_id', label:'Employee', type:'fk', refTable:'Employees', refLabel:'emp_name', required:true},
      {key:'loan_amount', label:'Loan amount', type:'number', required:true},
      {key:'monthly_emi', label:'Monthly EMI', type:'number', required:true},
      {key:'start_date', label:'Start date', type:'date', required:true},
      {key:'status', label:'Status', type:'select', options:['Active','Closed']}
    ],
    columns:['loan_id','emp_id','loan_amount','monthly_emi','start_date','status']
  },
  Tax: {
    label:'Tax', pk:'tax_id', icon:'ti-percentage',
    desc:'Income tax deducted by financial year',
    fields:[
      {key:'emp_id', label:'Employee', type:'fk', refTable:'Employees', refLabel:'emp_name', required:true},
      {key:'financial_year', label:'Financial year', type:'text', required:true, placeholder:'e.g. 2026-2027'},
      {key:'taxable_income', label:'Taxable income', type:'number'},
      {key:'tax_deducted', label:'Tax deducted', type:'number'}
    ],
    columns:['tax_id','emp_id','financial_year','taxable_income','tax_deducted']
  },
  BankDetails: {
    label:'Bank details', pk:'bank_id', icon:'ti-building-bank',
    desc:'Salary account details per employee',
    fields:[
      {key:'emp_id', label:'Employee', type:'fk', refTable:'Employees', refLabel:'emp_name', required:true},
      {key:'bank_name', label:'Bank name', type:'text', required:true},
      {key:'account_number', label:'Account number', type:'text', required:true},
      {key:'ifsc_code', label:'IFSC code', type:'text'}
    ],
    columns:['bank_id','emp_id','bank_name','account_number','ifsc_code']
  },
  Holidays: {
    label:'Holidays', pk:'holiday_id', icon:'ti-confetti',
    desc:'Company holiday calendar',
    fields:[
      {key:'holiday_name', label:'Holiday name', type:'text', required:true},
      {key:'holiday_date', label:'Date', type:'date', required:true},
      {key:'location', label:'Location', type:'text'}
    ],
    columns:['holiday_id','holiday_name','holiday_date','location']
  },
  Shifts: {
    label:'Shifts', pk:'shift_id', icon:'ti-clock-hour-9',
    desc:'Work shift timings',
    fields:[
      {key:'shift_name', label:'Shift name', type:'text', required:true},
      {key:'start_time', label:'Start time', type:'time', required:true},
      {key:'end_time', label:'End time', type:'time', required:true}
    ],
    columns:['shift_id','shift_name','start_time','end_time']
  },
  Projects: {
    label:'Projects', pk:'project_id', icon:'ti-briefcase',
    desc:'Client and internal projects',
    fields:[
      {key:'project_name', label:'Project name', type:'text', required:true},
      {key:'client_name', label:'Client name', type:'text'},
      {key:'start_date', label:'Start date', type:'date'},
      {key:'end_date', label:'End date', type:'date'}
    ],
    columns:['project_id','project_name','client_name','start_date','end_date']
  },
  EmployeeProjects: {
    label:'Employee projects', pk:'emp_project_id', icon:'ti-affiliate',
    desc:'Project staffing allocations',
    fields:[
      {key:'emp_id', label:'Employee', type:'fk', refTable:'Employees', refLabel:'emp_name', required:true},
      {key:'project_id', label:'Project', type:'fk', refTable:'Projects', refLabel:'project_name', required:true},
      {key:'role', label:'Role', type:'text'},
      {key:'allocation_pct', label:'Allocation %', type:'number'}
    ],
    columns:['emp_project_id','emp_id','project_id','role','allocation_pct']
  }
};

const TABLE_ORDER = ['Employees','Departments','Designations','Salary','Attendance','Payroll','Leaves','Bonus','Loans','Tax','BankDetails','Holidays','Shifts','Projects','EmployeeProjects'];

function nextId(table) {
  const pk = SCHEMA[table].pk;
  const rows = DB[table];
  if (rows.length === 0) return 1;
  return Math.max(...rows.map(r => r[pk])) + 1;
}

function lookupLabel(refTable, id) {
  const schema = SCHEMA[refTable];
  const row = DB[refTable].find(r => r[schema.pk] === Number(id));
  return row ? row[schema.refLabelKey || (refTable === 'Employees' ? 'emp_name' : Object.keys(row)[1])] : '—';
}
