using Microsoft.EntityFrameworkCore;
using RequestManagement.API.Data;
using RequestManagement.API.DTOs;
using RequestManagement.API.Models;

namespace RequestManagement.API.Services;

public class RequestsService(AppDbContext db) : IRequestsService
{
    public async Task<PaginatedResponseDto<RequestResponseDto>> GetAllAsync(int page, int limit)
    {
        var query = db.Requests
            .Where(r => r.DeletedAt == null)
            .OrderByDescending(r => r.CreatedAt);

        var total = await query.CountAsync();
        var totalPages = (int)Math.Ceiling((double)total / limit);

        var data = await query
            .Skip((page - 1) * limit)
            .Take(limit)
            .Select(r => MapToDto(r))
            .ToListAsync();

        return new PaginatedResponseDto<RequestResponseDto>
        {
            Data = data,
            Total = total,
            Page = page,
            TotalPages = totalPages
        };
    }

    public async Task<RequestResponseDto?> GetByIdAsync(int id)
    {
        var request = await db.Requests
            .Where(r => r.Id == id && r.DeletedAt == null)
            .FirstOrDefaultAsync();

        return request is null ? null : MapToDto(request);
    }

    public async Task<RequestResponseDto> CreateAsync(CreateRequestDto dto)
    {
        var request = new Request
        {
            Title = dto.Title,
            Type = dto.Type,
            RequesterName = dto.RequesterName,
            RequesterEmail = dto.RequesterEmail,
            Description = dto.Description,
            CreatedAt = DateTime.UtcNow
        };

        db.Requests.Add(request);
        await db.SaveChangesAsync();

        return MapToDto(request);
    }

    public async Task<RequestResponseDto?> UpdateAsync(int id, UpdateRequestDto dto)
    {
        var request = await db.Requests
            .Where(r => r.Id == id && r.DeletedAt == null)
            .FirstOrDefaultAsync();

        if (request is null) return null;

        request.Title = dto.Title;
        request.Type = dto.Type;
        request.RequesterName = dto.RequesterName;
        request.RequesterEmail = dto.RequesterEmail;
        request.Description = dto.Description;

        await db.SaveChangesAsync();

        return MapToDto(request);
    }

    public async Task<bool> SoftDeleteAsync(int id)
    {
        var request = await db.Requests
            .Where(r => r.Id == id && r.DeletedAt == null)
            .FirstOrDefaultAsync();

        if (request is null) return false;

        request.DeletedAt = DateTime.UtcNow;
        await db.SaveChangesAsync();

        return true;
    }

    private static RequestResponseDto MapToDto(Request r) => new()
    {
        Id = r.Id,
        Title = r.Title,
        Type = r.Type,
        RequesterName = r.RequesterName,
        RequesterEmail = r.RequesterEmail,
        Description = r.Description,
        CreatedAt = r.CreatedAt,
        DeletedAt = r.DeletedAt
    };
}
