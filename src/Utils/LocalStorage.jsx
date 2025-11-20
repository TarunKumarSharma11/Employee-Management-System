const Employees =
[
  {
    "id": 1,
    "firstname": "Rohan",
    "email": "employee1@example.com",
    "password": "123",
    "taskCount": { "active": 1, "newTask": 1, "completed": 1, "failed": 1 },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "title": "Prepare Sales Report",
        "description": "Compile the monthly sales summary for review.",
        "date": "2025-11-10",
        "category": "Reporting"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "title": "Attend Team Meeting",
        "description": "Join the scheduled weekly zoom meeting.",
        "date": "2025-11-05",
        "category": "Meetings"
      },
      {
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true,
        "title": "Client Follow-up",
        "description": "Call pending client for feedback.",
        "date": "2025-11-03",
        "category": "Communication"
      }
    ]
  },

  {
    "id": 2,
    "firstname": "Priya",
    "email": "employee2@example.com",
    "password": "123",
    "taskCount": { "active": 2, "newTask": 1, "completed": 1, "failed": 1 },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "title": "Database Cleanup",
        "description": "Remove duplicate and outdated entries.",
        "date": "2025-11-12",
        "category": "Maintenance"
      },
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false,
        "title": "Bug Fix #211",
        "description": "Resolve user authentication error.",
        "date": "2025-11-09",
        "category": "Development"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "title": "Code Review",
        "description": "Review PR submitted by team members.",
        "date": "2025-11-06",
        "category": "Development"
      },
      {
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true,
        "title": "API Testing",
        "description": "Test endpoints for new module.",
        "date": "2025-11-02",
        "category": "Testing"
      }
    ]
  },

  {
    "id": 3,
    "firstname": "Ananya",
    "email": "employee3@example.com",
    "password": "123",
    "taskCount": { "active": 1, "newTask": 1, "completed": 1, "failed": 1 },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "title": "Design Homepage Banner",
        "description": "Create new promotional banner for homepage.",
        "date": "2025-11-11",
        "category": "Design"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "title": "Logo Update",
        "description": "Update brand logo for mobile version.",
        "date": "2025-11-07",
        "category": "Design"
      },
      {
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true,
        "title": "UI Prototype",
        "description": "Create prototype for dashboard redesign.",
        "date": "2025-11-04",
        "category": "Design"
      }
    ]
  },

  {
    "id": 4,
    "firstname": "Vikram",
    "email": "employee4@example.com",
    "password": "123",
    "taskCount": { "active": 1, "newTask": 1, "completed": 1, "failed": 1 },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "title": "Inventory Check",
        "description": "Update stock levels in the system.",
        "date": "2025-11-13",
        "category": "Operations"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "title": "Shipment Scheduling",
        "description": "Schedule delivery for bulk orders.",
        "date": "2025-11-08",
        "category": "Logistics"
      },
      {
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true,
        "title": "Supplier Follow-Up",
        "description": "Call supplier regarding delayed shipment.",
        "date": "2025-11-03",
        "category": "Logistics"
      }
    ]
  },

  {
    "id": 5,
    "firstname": "Sneha",
    "email": "employee5@example.com",
    "password": "123",
    "taskCount": { "active": 1, "newTask": 2, "completed": 1, "failed": 1 },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "title": "Marketing Strategy Draft",
        "description": "Prepare a draft for next quarter marketing plan.",
        "date": "2025-11-10",
        "category": "Marketing"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "title": "Social Media Update",
        "description": "Post new product details on social platforms.",
        "date": "2025-11-06",
        "category": "Marketing"
      },
      {
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true,
        "title": "Campaign Analysis",
        "description": "Analyze last month's ad performance.",
        "date": "2025-11-02",
        "category": "Analytics"
      },
      {
        "active": false,
        "newTask": true,
        "completed": false,
        "failed": false,
        "title": "Customer Survey Plan",
        "description": "Prepare questions for December survey.",
        "date": "2025-11-12",
        "category": "Research"
      }
    ]
  }
];

  

const Admin=[{
    "id":1,
    "firstname": "Admin",
    "email":"admin@example.com",
    "password":"123"
}];


export const setLocalStorage=()=>{
    localStorage.setItem('Employees',JSON.stringify(Employees))
    localStorage.setItem('Admin',JSON.stringify(Admin))
}

export const getLocalStorage=()=>{
    const Employees=JSON.parse(localStorage.getItem('Employees'))
    const Admin=JSON.parse(localStorage.getItem('Admin'))
    return {Employees,Admin}
}



