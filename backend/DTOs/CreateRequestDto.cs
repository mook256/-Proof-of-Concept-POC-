using System.ComponentModel.DataAnnotations;

namespace RequestManagement.API.DTOs;

public class CreateRequestDto
{
    [Required(ErrorMessage = "หัวข้อ Request ต้องไม่ว่าง")]
    [MaxLength(255)]
    public string Title { get; set; } = string.Empty;

    [Required(ErrorMessage = "ประเภท Request ต้องเลือก 1 ในตัวเลือกที่กำหนด")]
    public string Type { get; set; } = string.Empty;

    [Required(ErrorMessage = "ชื่อผู้ส่ง Request ต้องไม่ว่าง")]
    [MaxLength(255)]
    public string RequesterName { get; set; } = string.Empty;

    [Required(ErrorMessage = "อีเมลต้องไม่ว่าง")]
    [MaxLength(255)]
    [EmailAddress(ErrorMessage = "รูปแบบอีเมลไม่ถูกต้อง")]
    public string RequesterEmail { get; set; } = string.Empty;

    [Required(ErrorMessage = "รายละเอียด Request ต้องไม่ว่าง")]
    public string Description { get; set; } = string.Empty;
}
