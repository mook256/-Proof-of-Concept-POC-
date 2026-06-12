using RequestManagement.API.DTOs;

namespace RequestManagement.API.Services;

public interface IRequestsService
{
    Task<PaginatedResponseDto<RequestResponseDto>> GetAllAsync(int page, int limit);
    Task<RequestResponseDto?> GetByIdAsync(int id);
    Task<RequestResponseDto> CreateAsync(CreateRequestDto dto);
    Task<RequestResponseDto?> UpdateAsync(int id, UpdateRequestDto dto);
    Task<bool> SoftDeleteAsync(int id);
}
