# Sample Data Generation Prompt for Cleanify

Use this prompt to generate realistic sample data for the Cleanify service request management system.

## AI Prompt for Sample Data Generation

```
Generate realistic sample data for a drainage service company called "Cleanify" that provides three types of services: drainage cleaning, sewer blockage removal, and regular maintenance. 

Create 50 service request records with the following structure and requirements:

## Database Schema Requirements

### Core Fields (Required for all records):
- userId: Generate realistic user IDs (e.g., "user_64a1b2c3d4e5f6g7h8i9j0")
- userName: Realistic names (mix of first and last names)
- userEmail: Professional email addresses (use domains like @gmail.com, @yahoo.com, @outlook.com)
- serviceType: Choose from exactly these three values: "drainage-cleaning", "sewer-blockage", "regular-maintenance"
- status: Choose from: "pending", "confirmed", "in-progress", "completed", "cancelled"
- priority: Choose from: "low", "medium", "high", "emergency"

### Location and Contact:
- location: Realistic addresses in various cities (include street address, city, state, zip code)
- contactPhone: US phone numbers in format (XXX) XXX-XXXX

### Scheduling:
- preferredDate: ISO date strings (YYYY-MM-DD) - mix of past and future dates
- preferredTime: Time slots like "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"
- scheduledDate: ISO date strings (can be empty for pending requests)
- scheduledTime: Time slots (can be empty for pending requests)

### Service-Specific Data (JSON strings):
For "drainage-cleaning":
- urgency: "low", "medium", "high"
- issueType: "blockage", "slow-drain", "backup", "overflow", "clog"
- previousAttempts: What customer tried before calling
- affectedAreas: Array of areas like ["kitchen sink", "bathroom", "basement", "outdoor drain"]

For "sewer-blockage":
- urgency: Usually "high" or "emergency"
- blockageType: "grease", "roots", "debris", "paper", "foreign-object"
- severity: "minor", "moderate", "severe"
- affectedFixtures: Array like ["toilet", "sink", "shower", "bathtub"]
- emergencyContact: Phone number for emergency contact

For "regular-maintenance":
- frequency: "weekly", "monthly", "quarterly", "biannually", "annually"
- maintenanceType: "cleaning", "inspection", "repair", "prevention"
- previousService: Date of last service (YYYY-MM-DD)
- specialRequirements: Any special needs or notes

### Additional Information:
- description: Detailed problem descriptions (2-3 sentences, realistic scenarios)
- notes: Additional customer notes (optional, some empty)
- images: JSON array of image URLs (use placeholder URLs like "https://example.com/image1.jpg")

### Tracking Information:
- assignedTechnician: Names like "John Smith", "Mike Johnson", "Sarah Davis", "Tom Wilson" (some empty for pending)
- estimatedCost: Numbers between 50-500 (some 0 for pending)
- actualCost: Numbers between 50-600 (some 0 for pending/in-progress)
- completionNotes: Professional completion notes (empty for pending/in-progress)

### Timestamps:
- createdAt: ISO datetime strings (mix of dates over last 6 months)
- updatedAt: ISO datetime strings (usually after createdAt)
- completedAt: ISO datetime strings (only for completed requests, empty for others)

## Data Distribution Requirements:
- 40% drainage-cleaning, 35% sewer-blockage, 25% regular-maintenance
- 20% pending, 15% confirmed, 20% in-progress, 40% completed, 5% cancelled
- 10% low priority, 50% medium, 30% high, 10% emergency
- Mix of residential and commercial addresses
- Realistic problem descriptions based on service type
- Some requests should have technicians assigned, others should be pending
- Cost estimates should be realistic for the service type

## Output Format:
Return as a JSON array where each object represents one service request. Use realistic data that would be found in a real drainage service company's database.

Example structure for one record:
{
  "userId": "user_64a1b2c3d4e5f6g7h8i9j0",
  "userName": "John Smith",
  "userEmail": "john.smith@gmail.com",
  "serviceType": "drainage-cleaning",
  "status": "completed",
  "priority": "medium",
  "location": "123 Main Street, Springfield, IL 62701",
  "contactPhone": "(555) 123-4567",
  "preferredDate": "2024-01-15",
  "preferredTime": "10:00",
  "scheduledDate": "2024-01-15",
  "scheduledTime": "10:00",
  "serviceData": "{\"urgency\":\"medium\",\"issueType\":\"blockage\",\"previousAttempts\":\"Tried plunger and drain cleaner\",\"affectedAreas\":[\"kitchen sink\",\"bathroom\"]}",
  "description": "Kitchen sink is draining very slowly and bathroom sink is completely blocked. Water backs up when running the dishwasher.",
  "notes": "Customer mentioned this started after a dinner party last weekend.",
  "images": "[\"https://example.com/blockage1.jpg\",\"https://example.com/blockage2.jpg\"]",
  "assignedTechnician": "Mike Johnson",
  "estimatedCost": 150,
  "actualCost": 175,
  "completionNotes": "Found grease buildup in kitchen drain and hair clog in bathroom. Used high-pressure water jetting and removed debris. System now flowing properly.",
  "createdAt": "2024-01-14T08:30:00.000Z",
  "updatedAt": "2024-01-15T11:45:00.000Z",
  "completedAt": "2024-01-15T11:45:00.000Z"
}
```

## Additional Instructions for AI

### Realistic Scenarios to Include:

**Drainage Cleaning:**
- Kitchen sink clogs from grease and food particles
- Bathroom drains blocked by hair and soap scum
- Outdoor drains clogged with leaves and debris
- Basement floor drains backing up
- Washing machine drain issues

**Sewer Blockage:**
- Main sewer line blocked by tree roots
- Toilet backing up into bathtub
- Multiple fixtures backing up simultaneously
- Sewer gas smells in the house
- Emergency calls for severe blockages

**Regular Maintenance:**
- Quarterly drain cleaning for restaurants
- Monthly maintenance for apartment complexes
- Annual inspection and cleaning
- Preventive maintenance for commercial buildings
- Seasonal cleaning before winter

### Geographic Distribution:
- Mix of urban, suburban, and rural addresses
- Various US cities and states
- Different types of properties (houses, apartments, businesses)

### Time Distribution:
- Requests spread over the last 6 months
- More requests during winter months (drainage issues)
- Some emergency calls at odd hours
- Regular maintenance scheduled during business hours

### Cost Realism:
- Drainage cleaning: $75-200
- Sewer blockage: $150-400
- Regular maintenance: $100-300
- Emergency calls: 20-50% higher than regular rates

### Technician Names:
Use realistic technician names like:
- John Smith, Mike Johnson, Sarah Davis, Tom Wilson
- Robert Brown, Jennifer Garcia, David Miller, Lisa Anderson
- Michael Taylor, Amanda White, Christopher Lee, Jessica Martinez

This prompt will generate comprehensive, realistic sample data that matches your Cleanify database schema and provides good test data for your admin dashboard.
