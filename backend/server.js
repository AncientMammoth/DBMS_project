import express from "express"
import cors from "cors"
import mysql from "mysql2/promise"
import dotenv from "dotenv"

dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())

// Database connection pool
const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "blood_donation_system",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
})

// Helper function to query database
async function query(sql, values) {
  const connection = await pool.getConnection()
  try {
    const [results] = await connection.execute(sql, values)
    return results
  } finally {
    connection.release()
  }
}

// ============ DONOR ENDPOINTS ============
app.get("/api/donors", async (req, res) => {
  try {
    const donors = await query("SELECT * FROM DONOR ORDER BY CreatedAt DESC")
    res.json(donors)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

app.get("/api/donors/:id", async (req, res) => {
  try {
    const donor = await query("SELECT * FROM DONOR WHERE DonorID = ?", [req.params.id])
    res.json(donor[0] || null)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

app.post("/api/donors", async (req, res) => {
  try {
    const { Name, Age, Gender, BloodType, Contact } = req.body
    const result = await query("INSERT INTO DONOR (Name, Age, Gender, BloodType, Contact) VALUES (?, ?, ?, ?, ?)", [
      Name,
      Age,
      Gender,
      BloodType,
      Contact,
    ])
    res.json({ DonorID: result.insertId, Name, Age, Gender, BloodType, Contact })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// ============ BLOOD BANK ENDPOINTS ============
app.get("/api/bloodbanks", async (req, res) => {
  try {
    const banks = await query("SELECT * FROM BLOODBANK ORDER BY CreatedAt DESC")
    res.json(banks)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

app.get("/api/bloodbanks/:id", async (req, res) => {
  try {
    const bank = await query("SELECT * FROM BLOODBANK WHERE BloodBankID = ?", [req.params.id])
    res.json(bank[0] || null)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

app.post("/api/bloodbanks", async (req, res) => {
  try {
    const { Name, Location, Contact } = req.body
    const result = await query("INSERT INTO BLOODBANK (Name, Location, Contact) VALUES (?, ?, ?)", [
      Name,
      Location,
      Contact,
    ])
    res.json({ BloodBankID: result.insertId, Name, Location, Contact })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// ============ HOSPITAL ENDPOINTS ============
app.get("/api/hospitals", async (req, res) => {
  try {
    const hospitals = await query("SELECT * FROM HOSPITAL ORDER BY CreatedAt DESC")
    res.json(hospitals)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

app.get("/api/hospitals/:id", async (req, res) => {
  try {
    const hospital = await query("SELECT * FROM HOSPITAL WHERE HospitalID = ?", [req.params.id])
    res.json(hospital[0] || null)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

app.post("/api/hospitals", async (req, res) => {
  try {
    const { Name, Location, Contact } = req.body
    const result = await query("INSERT INTO HOSPITAL (Name, Location, Contact) VALUES (?, ?, ?)", [
      Name,
      Location,
      Contact,
    ])
    res.json({ HospitalID: result.insertId, Name, Location, Contact })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// ============ DONATION ENDPOINTS ============
app.get("/api/donations", async (req, res) => {
  try {
    const donations = await query(`
      SELECT d.*, donor.Name as DonorName, donor.BloodType, bb.Name as BloodBankName
      FROM DONATION d
      JOIN DONOR donor ON d.DonorID = donor.DonorID
      JOIN BLOODBANK bb ON d.BloodBankID = bb.BloodBankID
      ORDER BY d.Date DESC
    `)
    res.json(donations)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

app.post("/api/donations", async (req, res) => {
  try {
    const { DonorID, BloodBankID, Quantity, Date } = req.body
    const result = await query("INSERT INTO DONATION (DonorID, BloodBankID, Quantity, Date) VALUES (?, ?, ?, ?)", [
      DonorID,
      BloodBankID,
      Quantity,
      Date,
    ])
    res.json({ DonationID: result.insertId, DonorID, BloodBankID, Quantity, Date })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// ============ REQUEST ENDPOINTS ============
app.get("/api/requests", async (req, res) => {
  try {
    const requests = await query(`
      SELECT r.*, h.Name as HospitalName, bb.Name as BloodBankName
      FROM REQUEST r
      JOIN HOSPITAL h ON r.HospitalID = h.HospitalID
      LEFT JOIN BLOODBANK bb ON r.BloodBankID = bb.BloodBankID
      ORDER BY r.DateRegistered DESC
    `)
    res.json(requests)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

app.post("/api/requests", async (req, res) => {
  try {
    const { HospitalID, BloodBankID, PatientName, BloodGroup, UnitsRequired, DateRegistered } = req.body
    const result = await query(
      "INSERT INTO REQUEST (HospitalID, BloodBankID, PatientName, BloodGroup, UnitsRequired, DateRegistered, Status) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [HospitalID, BloodBankID, PatientName, BloodGroup, UnitsRequired, DateRegistered, "Pending"],
    )
    res.json({ RequestID: result.insertId, ...req.body, Status: "Pending" })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

app.put("/api/requests/:id", async (req, res) => {
  try {
    const { Status, BloodBankID } = req.body
    await query("UPDATE REQUEST SET Status = ?, BloodBankID = ? WHERE RequestID = ?", [
      Status,
      BloodBankID,
      req.params.id,
    ])
    res.json({ success: true })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// ============ RECIPIENT ENDPOINTS ============
app.get("/api/recipients", async (req, res) => {
  try {
    const recipients = await query(`
      SELECT r.*, h.Name as HospitalName
      FROM RECIPIENT r
      JOIN HOSPITAL h ON r.HospitalID = h.HospitalID
      ORDER BY r.CreatedAt DESC
    `)
    res.json(recipients)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

app.post("/api/recipients", async (req, res) => {
  try {
    const { Name, BloodGroup, Quantity, Contact, HospitalID } = req.body
    const result = await query(
      "INSERT INTO RECIPIENT (Name, BloodGroup, Quantity, Contact, HospitalID) VALUES (?, ?, ?, ?, ?)",
      [Name, BloodGroup, Quantity, Contact, HospitalID],
    )
    res.json({ RecipientID: result.insertId, Name, BloodGroup, Quantity, Contact, HospitalID })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// ============ BLOOD STOCK ENDPOINTS ============
app.get("/api/blood-stock", async (req, res) => {
  try {
    const stock = await query("SELECT * FROM BLOOD_STOCK")
    res.json(stock)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

app.get("/api/blood-stock/:bloodBankId", async (req, res) => {
  try {
    const stock = await query("SELECT * FROM BLOOD_STOCK WHERE BloodBankID = ?", [req.params.bloodBankId])
    res.json(stock)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// ============ ANALYTICS ENDPOINTS ============
app.get("/api/analytics/donor-stats", async (req, res) => {
  try {
    const stats = await query(`
      SELECT BloodType, COUNT(*) as Count, AVG(Age) as AvgAge
      FROM DONOR
      GROUP BY BloodType
    `)
    res.json(stats)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

app.get("/api/analytics/donation-stats", async (req, res) => {
  try {
    const stats = await query(`
      SELECT 
        COUNT(*) as TotalDonations,
        SUM(Quantity) as TotalUnits,
        AVG(Quantity) as AvgUnitsPerDonation
      FROM DONATION
    `)
    res.json(stats[0])
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

app.get("/api/analytics/request-stats", async (req, res) => {
  try {
    const stats = await query(`
      SELECT Status, COUNT(*) as Count
      FROM REQUEST
      GROUP BY Status
    `)
    res.json(stats)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
