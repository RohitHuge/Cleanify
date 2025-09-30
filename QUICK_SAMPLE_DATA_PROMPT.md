# Quick Sample Data Prompt for Cleanify

## Simple AI Prompt

```
Generate 50 realistic service request records for a drainage company with these exact fields:

**Required Fields:**
- userId: "user_" + random string
- userName: Realistic names
- userEmail: Professional emails
- serviceType: "drainage-cleaning" (40%), "sewer-blockage" (35%), "regular-maintenance" (25%)
- status: "pending" (20%), "confirmed" (15%), "in-progress" (20%), "completed" (40%), "cancelled" (5%)
- priority: "low" (10%), "medium" (50%), "high" (30%), "emergency" (10%)
- location: US addresses with city, state, zip
- contactPhone: (XXX) XXX-XXXX format
- preferredDate: YYYY-MM-DD (mix of past/future)
- preferredTime: "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"
- scheduledDate: YYYY-MM-DD (empty for pending)
- scheduledTime: Time slots (empty for pending)
- serviceData: JSON string with service-specific data
- description: 2-3 sentence problem descriptions
- notes: Optional additional notes
- images: JSON array of placeholder URLs
- assignedTechnician: Names like "John Smith", "Mike Johnson" (empty for pending)
- estimatedCost: 50-500 (0 for pending)
- actualCost: 50-600 (0 for pending/in-progress)
- completionNotes: Professional notes (empty for pending/in-progress)
- createdAt: ISO datetime (last 6 months)
- updatedAt: ISO datetime (after createdAt)
- completedAt: ISO datetime (only for completed, empty for others)

**Service-Specific Data (JSON strings):**

Drainage Cleaning:
{"urgency":"medium","issueType":"blockage","previousAttempts":"Tried plunger","affectedAreas":["kitchen sink"]}

Sewer Blockage:
{"urgency":"high","blockageType":"roots","severity":"severe","affectedFixtures":["toilet","sink"],"emergencyContact":"(555) 123-4567"}

Regular Maintenance:
{"frequency":"monthly","maintenanceType":"cleaning","previousService":"2024-01-01","specialRequirements":"None"}

**Realistic Scenarios:**
- Kitchen sink clogs from grease
- Toilet backing up into bathtub
- Outdoor drains with leaves
- Tree roots in sewer line
- Quarterly restaurant maintenance
- Emergency calls at odd hours

Return as JSON array with 50 records.
```

## Sample Record Structure

```json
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
  "serviceData": "{\"urgency\":\"medium\",\"issueType\":\"blockage\",\"previousAttempts\":\"Tried plunger\",\"affectedAreas\":[\"kitchen sink\"]}",
  "description": "Kitchen sink draining slowly, water backs up when running dishwasher.",
  "notes": "Started after dinner party last weekend",
  "images": "[\"https://example.com/image1.jpg\"]",
  "assignedTechnician": "Mike Johnson",
  "estimatedCost": 150,
  "actualCost": 175,
  "completionNotes": "Found grease buildup, used high-pressure jetting, system flowing properly.",
  "createdAt": "2024-01-14T08:30:00.000Z",
  "updatedAt": "2024-01-15T11:45:00.000Z",
  "completedAt": "2024-01-15T11:45:00.000Z"
}
```

## How to Use

1. Copy the prompt above
2. Paste it into ChatGPT, Claude, or any AI assistant
3. The AI will generate 50 realistic service request records
4. Use the generated JSON data to populate your Appwrite database
5. Test your admin dashboard with the sample data

## Data Distribution

- **Service Types**: 20 drainage-cleaning, 17 sewer-blockage, 13 regular-maintenance
- **Status**: 10 pending, 8 confirmed, 10 in-progress, 20 completed, 2 cancelled
- **Priority**: 5 low, 25 medium, 15 high, 5 emergency
- **Time Range**: Last 6 months with realistic distribution
- **Costs**: Realistic pricing based on service type and complexity
