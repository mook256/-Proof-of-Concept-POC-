using Microsoft.AspNetCore.Mvc;
using RequestManagement.API.DTOs;
using RequestManagement.API.Services;

namespace RequestManagement.API.Controllers;

[ApiController]
[Route("api/requests")]
[Produces("application/json")]
public class RequestsController(IRequestsService requestsService) : ControllerBase
{
    /// <summary>ดึงรายการ Request ทั้งหมด (รองรับ Pagination)</summary>
    [HttpGet]
    [ProducesResponseType(typeof(PaginatedResponseDto<RequestResponseDto>), StatusCodes.Status200OK)]
    public async Task<IActionResult> GetAll(
        [FromQuery] int page = 1,
        [FromQuery] int limit = 10)
    {
        if (page < 1) page = 1;
        if (limit < 1) limit = 10;

        var result = await requestsService.GetAllAsync(page, limit);
        return Ok(result);
    }

    /// <summary>ดึงข้อมูล Request เดี่ยวตาม ID</summary>
    [HttpGet("{id:int}")]
    [ProducesResponseType(typeof(RequestResponseDto), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> GetById(int id)
    {
        var result = await requestsService.GetByIdAsync(id);
        return result is null ? NotFound(new { message = $"Request #{id} ไม่พบหรือถูกลบแล้ว" }) : Ok(result);
    }

    /// <summary>สร้าง Request ใหม่</summary>
    [HttpPost]
    [ProducesResponseType(typeof(RequestResponseDto), StatusCodes.Status201Created)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    public async Task<IActionResult> Create([FromBody] CreateRequestDto dto)
    {
        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        var result = await requestsService.CreateAsync(dto);
        return CreatedAtAction(nameof(GetById), new { id = result.Id }, result);
    }

    /// <summary>แก้ไข Request ตาม ID</summary>
    [HttpPut("{id:int}")]
    [ProducesResponseType(typeof(RequestResponseDto), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> Update(int id, [FromBody] UpdateRequestDto dto)
    {
        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        var result = await requestsService.UpdateAsync(id, dto);
        return result is null ? NotFound(new { message = $"Request #{id} ไม่พบหรือถูกลบแล้ว" }) : Ok(result);
    }

    /// <summary>ลบ Request (Soft Delete) ตาม ID</summary>
    [HttpDelete("{id:int}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> Delete(int id)
    {
        var success = await requestsService.SoftDeleteAsync(id);
        return success ? NoContent() : NotFound(new { message = $"Request #{id} ไม่พบหรือถูกลบแล้ว" });
    }
}
