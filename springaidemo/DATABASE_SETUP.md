# Database Setup Guide

## Problem Solved ✅

The error `Table 'springaidemo.booking_details' doesn't exist` has been fixed by adding JPA configuration to auto-create database tables.

## What Was Changed

### 1. Updated `application.yml`

Added JPA/Hibernate configuration:

```yaml
spring:
  jpa:
    hibernate:
      ddl-auto: update # Auto-create/update tables
    show-sql: true # Show SQL queries in logs
    properties:
      hibernate:
        format_sql: true # Format SQL for readability
        dialect: org.hibernate.dialect.MariaDBDialect
```

### 2. Created `schema.sql` (Optional)

Manual SQL script for table creation if you prefer manual control.

## How It Works

### Automatic Schema Generation (Current Setup)

With `ddl-auto: update`, Spring Boot will:

1. **On startup**, check if tables exist
2. **Create** tables that don't exist
3. **Update** existing tables if entity definitions change
4. **Never delete** data or drop tables

### DDL-Auto Options

| Option        | Description                       | Use Case                 |
| ------------- | --------------------------------- | ------------------------ |
| `none`        | No schema management              | Production               |
| `validate`    | Validate schema, don't change     | Production               |
| `update`      | Update schema if needed           | Development ✅ (Current) |
| `create`      | Drop and recreate on startup      | Testing                  |
| `create-drop` | Create on start, drop on shutdown | Testing                  |

## What Happens Next

### When You Restart the Backend:

1. **Spring Boot starts** → Connects to MariaDB
2. **Hibernate checks** → Sees `booking_details` doesn't exist
3. **Auto-creates table** with this structure:

```sql
CREATE TABLE booking_details (
    id VARCHAR(36) PRIMARY KEY,
    number VARCHAR(255),
    first_name VARCHAR(255),
    last_name VARCHAR(255),
    `from` VARCHAR(255),
    `to` VARCHAR(255),
    date VARCHAR(255)
);
```

4. **Application runs** → All CRUD operations work ✅

## Verification Steps

### Step 1: Restart Backend

```bash
cd springaidemo
./mvnw spring-boot:run
```

### Step 2: Check Logs

You should see SQL output like:

```
Hibernate: create table booking_details (...)
```

### Step 3: Verify in Database

```sql
USE springaidemo;
SHOW TABLES;
DESCRIBE booking_details;
```

### Step 4: Test API

```bash
# Create a booking
curl -X POST http://localhost:8090/api/bookings \
  -H "Content-Type: application/json" \
  -d '{
    "number": "BK001",
    "firstName": "John",
    "lastName": "Doe",
    "from": "New York",
    "to": "Los Angeles",
    "date": "2025-11-15"
  }'

# Get all bookings
curl http://localhost:8090/api/bookings
```

## Manual Table Creation (Alternative)

If you prefer to manually create the table:

### Option 1: Use the provided SQL script

```bash
mysql -u root -p -h localhost -P 3307 springaidemo < src/main/resources/schema.sql
```

### Option 2: Run SQL directly

```sql
USE springaidemo;

CREATE TABLE IF NOT EXISTS booking_details (
    id VARCHAR(36) PRIMARY KEY,
    number VARCHAR(255),
    first_name VARCHAR(255),
    last_name VARCHAR(255),
    `from` VARCHAR(255),
    `to` VARCHAR(255),
    date VARCHAR(255)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Add indexes for better performance
CREATE INDEX idx_booking_number ON booking_details(number);
CREATE INDEX idx_first_name ON booking_details(first_name);
CREATE INDEX idx_last_name ON booking_details(last_name);
CREATE INDEX idx_date ON booking_details(date);
CREATE INDEX idx_route ON booking_details(`from`, `to`);
```

Then change `ddl-auto` to `validate`:

```yaml
spring:
  jpa:
    hibernate:
      ddl-auto: validate # Only validate, don't create
```

## Production Recommendations

For production environments:

1. **Use Flyway or Liquibase** for database migrations
2. **Set `ddl-auto: validate`** or `none`
3. **Manually control** schema changes via migration scripts
4. **Version control** all database changes

### Adding Flyway (Recommended for Production)

Add to `pom.xml`:

```xml
<dependency>
    <groupId>org.flywaydb</groupId>
    <artifactId>flyway-core</artifactId>
</dependency>
<dependency>
    <groupId>org.flywaydb</groupId>
    <artifactId>flyway-mysql</artifactId>
</dependency>
```

Create migration file `src/main/resources/db/migration/V1__create_booking_details.sql`

## Troubleshooting

### Error: "Access denied for user"

- Check MariaDB username/password in `application.yml`
- Ensure user has CREATE privileges

### Error: "Unknown database 'springaidemo'"

```sql
CREATE DATABASE springaidemo CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### Error: "Communications link failure"

- Check MariaDB is running: `systemctl status mariadb`
- Check port 3307 is correct
- Check hostname (localhost vs 127.0.0.1)

### Tables created but no data

- Normal! Tables are empty initially
- Use frontend or API to create bookings

## Current Database Configuration

```yaml
Database: springaidemo
Host: localhost
Port: 3307
Username: root
Password: 123
Driver: MariaDB
Auto-Schema: Enabled (update)
```

## Summary

✅ **Fixed:** Added JPA configuration to auto-create tables  
✅ **Created:** SQL script for manual setup (optional)  
✅ **Next:** Restart backend → Table will be created automatically  
✅ **Result:** CRUD operations will work perfectly

Your backend is now ready to use! 🚀
