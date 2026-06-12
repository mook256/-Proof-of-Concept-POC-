# REQUIREMENTS: ระบบจัดการ Request (POC - นักวิชาการคอมพิวเตอร์)

## บริบทโครงการ

พัฒนา **Web-based Application** สำหรับ **Integrated Service Platform** ของสำนักทรัพยากรการเรียนรู้คุณหญิงหลง อรรถกระวีสุนทร มหาวิทยาลัยสงขลานครินทร์ วิทยาเขตหาดใหญ่

ระบบต้องเชื่อมต่อกับฐานข้อมูล **PostgreSQL** ผ่าน **RESTful APIs**

---

## Tech Stack (ที่แนะนำ — ได้คะแนนโบนัส 10%)

- **Frontend**: React + TypeScript
- **Backend**: C# (ASP.NET Core Web API)
- **Database**: PostgreSQL

---

## Database Schema

### ตาราง `requests`

| Column | Type | Constraints | หมายเหตุ |
|---|---|---|---|
| `id` | SERIAL / UUID | PRIMARY KEY | เลขที่ Request |
| `title` | VARCHAR(255) | NOT NULL | หัวข้อ Request |
| `type` | VARCHAR(100) | NOT NULL | ประเภท Request |
| `requester_name` | VARCHAR(255) | NOT NULL | ชื่อผู้ส่งคำขอ |
| `requester_email` | VARCHAR(255) | NOT NULL | อีเมลผู้ส่งคำขอ |
| `description` | TEXT | NOT NULL | รายละเอียด Request |
| `created_at` | TIMESTAMP | DEFAULT NOW() | วันที่สร้าง |
| `deleted_at` | TIMESTAMP | NULL | วันที่ลบ (Soft Delete) |

> **หมายเหตุ**: record ที่ `deleted_at IS NOT NULL` ถือว่าถูกลบแล้ว — ต้องกรองออกจากทุก query

---

## RESTful API Endpoints

| Method | Endpoint | คำอธิบาย |
|---|---|---|
| `GET` | `/api/requests` | ดึงรายการ Request (รองรับ pagination) |
| `POST` | `/api/requests` | สร้าง Request ใหม่ |
| `GET` | `/api/requests/:id` | ดึงข้อมูล Request เดี่ยว |
| `PUT` | `/api/requests/:id` | แก้ไข Request |
| `DELETE` | `/api/requests/:id` | ลบ Request (Soft Delete) |

### Query Parameters (GET /api/requests)

```
GET /api/requests?page=1&limit=10
```

- `page` — หน้าปัจจุบัน (default: 1)
- `limit` — จำนวนรายการต่อหน้า (default: 10)

### Response Format (รายการ)

```json
{
  "data": [ /* array of request objects */ ],
  "total": 100,
  "page": 1,
  "totalPages": 10
}
```

---

## Features

### 1. แสดงรายการ Request (List Page)

- แสดงรายการ Request ทั้งหมดในรูปแบบ **ตาราง**
- แสดง **10 รายการต่อหน้า** พร้อม Pagination
- คอลัมน์ในตาราง:
  - เลขที่ Request
  - หัวข้อ Request
  - ประเภท Request
  - ชื่อผู้ส่งคำขอ
  - อีเมลผู้ส่งคำขอ
  - วันที่สร้าง
- มีปุ่มสำหรับแก้ไขแต่ละรายการ

---

### 2. เพิ่ม Request (Create Form)

- หน้าฟอร์มสำหรับสร้าง Request ใหม่
- **Fields ที่ต้องกรอก (ทั้งหมด required):**

| Field | Validation |
|---|---|
| หัวข้อ Request | ต้องกรอก |
| ประเภท Request | ต้องเลือกจาก dropdown |
| ชื่อผู้ส่ง Request | ต้องกรอก |
| อีเมลผู้ส่ง Request | ต้องกรอก + รูปแบบ email ถูกต้อง |
| รายละเอียด Request | ต้องกรอก |

- **ตัวเลือกประเภท Request** (dropdown):
  1. บริการ Find Fulltext 4U
  2. บริการตรวจการคัดลอกผลงาน (iThenticate)
  3. บริการนำส่งหนังสือ (Book Delivery)

- ปุ่ม **"บันทึก"** → POST ข้อมูลไปยัง API → redirect กลับหน้ารายการ

---

### 3. แก้ไข Request (Edit Form)

- หน้าฟอร์มสำหรับแก้ไข Request ที่มีอยู่
- **โหลดค่าปัจจุบัน** ของ Request มาแสดงในฟอร์มก่อน
- Validation เหมือนกับหน้าเพิ่ม Request
- ปุ่ม **"บันทึกการเปลี่ยนแปลง"** → PUT ข้อมูลไปยัง API → redirect กลับหน้ารายการ

---

### 4. ลบ Request (Soft Delete)

- มีปุ่ม **"ลบ"** ในหน้าแก้ไข
- เมื่อกดปุ่มลบ → แสดง **dialog ยืนยัน** ก่อนดำเนินการ
- เมื่อยืนยัน → DELETE ไปยัง API → บันทึก `deleted_at` (Soft Delete)
- **ไม่ลบ record จริงออกจากฐานข้อมูล**

---

## Input Validation Rules

| Field | Rule |
|---|---|
| หัวข้อ | ต้องไม่ว่าง |
| ประเภท | ต้องเลือก 1 ใน 3 ตัวเลือก |
| ชื่อผู้ส่ง | ต้องไม่ว่าง |
| อีเมล | ต้องไม่ว่าง + format ถูกต้อง (regex หรือ HTML5 email validation) |
| รายละเอียด | ต้องไม่ว่าง |

- แสดง error message ใต้แต่ละ field เมื่อ validation ไม่ผ่าน
- ไม่ให้ submit form หาก validation ไม่ผ่าน

---

## UX/UI Guidelines

- อินเทอร์เฟซสะอาด ใช้งานง่าย (คะแนน 30 คะแนน)
- Responsive design (รองรับหน้าจอต่าง ๆ)
- มี feedback ชัดเจน เช่น loading state, success/error notification
- Dialog ยืนยันการลบต้องชัดเจน ป้องกันการลบโดยไม่ตั้งใจ

---

## เกณฑ์การให้คะแนน

| หัวข้อ | คะแนน |
|---|---|
| แสดงรายการ Request | 20 |
| เพิ่ม Request | 10 |
| แก้ไขข้อมูล Request | 10 |
| ลบ Request | 10 |
| UX/UI | 30 |
| Database (ออกแบบ + เชื่อมต่อ PostgreSQL) | 20 |
| **รวม** | **100** |
| โบนัส (React + TypeScript + Node.js + C#) | +10% |

เกณฑ์ผ่าน: ต้องได้ **ไม่ต่ำกว่า 70%**
