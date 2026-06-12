namespace RequestManagement.API.DTOs;

public class PaginatedResponseDto<T>
{
    public IEnumerable<T> Data { get; set; } = [];
    public int Total { get; set; }
    public int Page { get; set; }
    public int TotalPages { get; set; }
}
