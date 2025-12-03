
CREATE DATABASE IF NOT EXISTS blood_donation_system;
USE blood_donation_system;

CREATE TABLE BLOODBANK (
    BloodBankID INT PRIMARY KEY AUTO_INCREMENT,
    Name VARCHAR(255) NOT NULL UNIQUE,
    Location VARCHAR(255) NOT NULL,
    Contact VARCHAR(20) NOT NULL,
    CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UpdatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE DONOR (
    DonorID INT PRIMARY KEY AUTO_INCREMENT,
    Name VARCHAR(255) NOT NULL,
    Age INT NOT NULL CHECK (Age >= 18 AND Age <= 120),
    Gender ENUM('M', 'F', 'Other') NOT NULL,
    BloodType ENUM('O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-') NOT NULL,
    Contact VARCHAR(20) NOT NULL UNIQUE,
    CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UpdatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_BloodType (BloodType),
    INDEX idx_Contact (Contact)
);

CREATE TABLE DONATION (
    DonationID INT PRIMARY KEY AUTO_INCREMENT,
    DonorID INT NOT NULL,
    BloodBankID INT NOT NULL,
    Quantity INT NOT NULL CHECK (Quantity > 0),
    Date DATE NOT NULL,
    CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (DonorID) REFERENCES DONOR(DonorID) ON DELETE CASCADE,
    FOREIGN KEY (BloodBankID) REFERENCES BLOODBANK(BloodBankID) ON DELETE CASCADE,
    INDEX idx_DonorID (DonorID),
    INDEX idx_BloodBankID (BloodBankID),
    INDEX idx_Date (Date)
);

CREATE TABLE HOSPITAL (
    HospitalID INT PRIMARY KEY AUTO_INCREMENT,
    Name VARCHAR(255) NOT NULL UNIQUE,
    Location VARCHAR(255) NOT NULL,
    Contact VARCHAR(20) NOT NULL,
    CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UpdatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE REQUEST (
    RequestID INT PRIMARY KEY AUTO_INCREMENT,
    HospitalID INT NOT NULL,
    BloodBankID INT,
    PatientName VARCHAR(255) NOT NULL,
    BloodGroup ENUM('O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-') NOT NULL,
    UnitsRequired INT NOT NULL CHECK (UnitsRequired > 0),
    DateRegistered DATE NOT NULL,
    Status ENUM('Pending', 'Fulfilled', 'Rejected', 'Partially Fulfilled') DEFAULT 'Pending',
    CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UpdatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (HospitalID) REFERENCES HOSPITAL(HospitalID) ON DELETE CASCADE,
    FOREIGN KEY (BloodBankID) REFERENCES BLOODBANK(BloodBankID) ON DELETE SET NULL,
    INDEX idx_HospitalID (HospitalID),
    INDEX idx_BloodBankID (BloodBankID),
    INDEX idx_Status (Status),
    INDEX idx_BloodGroup (BloodGroup)
);

CREATE TABLE RECIPIENT (
    RecipientID INT PRIMARY KEY AUTO_INCREMENT,
    Name VARCHAR(255) NOT NULL,
    BloodGroup ENUM('O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-') NOT NULL,
    Quantity INT NOT NULL CHECK (Quantity > 0),
    Contact VARCHAR(20) NOT NULL,
    HospitalID INT NOT NULL,
    CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UpdatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (HospitalID) REFERENCES HOSPITAL(HospitalID) ON DELETE CASCADE,
    INDEX idx_HospitalID (HospitalID),
    INDEX idx_BloodGroup (BloodGroup)
);

CREATE VIEW BLOOD_STOCK AS
SELECT 
    bb.BloodBankID,
    bb.Name AS BloodBankName,
    bb.Location,
    d.BloodType,
    COALESCE(SUM(d.Quantity), 0) AS AvailableUnits,
    COUNT(DISTINCT don.DonationID) AS TotalDonations
FROM BLOODBANK bb
CROSS JOIN (
    SELECT DISTINCT BloodType FROM DONOR
) d
LEFT JOIN DONATION don ON bb.BloodBankID = don.BloodBankID 
    AND d.BloodType = (SELECT BloodType FROM DONOR WHERE DonorID = don.DonorID)
GROUP BY bb.BloodBankID, d.BloodType;

CREATE VIEW FULFILLMENT_HISTORY AS
SELECT 
    r.RequestID,
    h.Name AS HospitalName,
    bb.Name AS BloodBankName,
    r.PatientName,
    r.BloodGroup,
    r.UnitsRequired,
    r.DateRegistered,
    r.Status,
    r.UpdatedAt
FROM REQUEST r
JOIN HOSPITAL h ON r.HospitalID = h.HospitalID
LEFT JOIN BLOODBANK bb ON r.BloodBankID = bb.BloodBankID;

INSERT INTO BLOODBANK (Name, Location, Contact) VALUES
('Red Cross Blood Bank - Mumbai', 'Mumbai, Maharashtra', '9876543210'),
('Apollo Blood Bank - Delhi', 'Delhi', '9876543211'),
('Fortis Blood Bank - Bangalore', 'Bangalore, Karnataka', '9876543212'),
('Max Healthcare Blood Bank - Pune', 'Pune, Maharashtra', '9876543213');

INSERT INTO DONOR (Name, Age, Gender, BloodType, Contact) VALUES
('Rajesh Kumar', 28, 'M', 'O+', '9001111111'),
('Priya Singh', 32, 'F', 'A+', '9001111112'),
('Amit Patel', 45, 'M', 'B+', '9001111113'),
('Sneha Gupta', 26, 'F', 'AB+', '9001111114'),
('Vikram Sharma', 35, 'M', 'O-', '9001111115'),
('Neha Reddy', 29, 'F', 'A-', '9001111116');

INSERT INTO HOSPITAL (Name, Location, Contact) VALUES
('Lilavati Hospital', 'Mumbai', '9876500001'),
('AIIMS Delhi', 'Delhi', '9876500002'),
('St. Johns Medical College', 'Bangalore', '9876500003'),
('Ruby Hall Clinic', 'Pune', '9876500004');

INSERT INTO DONATION (DonorID, BloodBankID, Quantity, Date) VALUES
(1, 1, 450, '2025-11-20'),
(2, 1, 450, '2025-11-18'),
(3, 2, 450, '2025-11-15'),
(4, 2, 450, '2025-11-20'),
(5, 3, 450, '2025-11-19'),
(6, 3, 450, '2025-11-17'),
(1, 1, 450, '2025-11-10'),
(2, 2, 450, '2025-11-12');

INSERT INTO REQUEST (HospitalID, BloodBankID, PatientName, BloodGroup, UnitsRequired, DateRegistered, Status) VALUES
(1, 1, 'John Doe', 'O+', 2, '2025-11-20', 'Fulfilled'),
(2, 2, 'Jane Smith', 'A+', 1, '2025-11-19', 'Pending'),
(3, 3, 'Robert Johnson', 'B+', 3, '2025-11-20', 'Fulfilled'),
(4, 1, 'Sarah Williams', 'AB+', 2, '2025-11-18', 'Partially Fulfilled'),
(1, 2, 'Michael Brown', 'O-', 1, '2025-11-17', 'Fulfilled');

INSERT INTO RECIPIENT (Name, BloodGroup, Quantity, Contact, HospitalID) VALUES
('John Doe', 'O+', 2, '9001122223', 1),
('Jane Smith', 'A+', 1, '9001122224', 2),
('Robert Johnson', 'B+', 3, '9001122225', 3),
('Sarah Williams', 'AB+', 2, '9001122226', 4),
('Michael Brown', 'O-', 1, '9001122227', 1);
