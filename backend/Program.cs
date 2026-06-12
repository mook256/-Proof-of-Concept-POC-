using Microsoft.EntityFrameworkCore;
using RequestManagement.API.Data;
using RequestManagement.API.Services;

var builder = WebApplication.CreateBuilder(args);

// Controllers + Swagger
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new()
    {
        Title = "Request Management System API",
        Description = "API for managing library service requests — สำนักทรัพยากรการเรียนรู้คุณหญิงหลง อรรถกระวีสุนทร มหาวิทยาลัยสงขลานครินทร์",
        Version = "v1"
    });
});

// Database — supports both .NET ConnectionStrings and DATABASE_URL (Docker)
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection")
    ?? builder.Configuration["DATABASE_URL"];

builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseNpgsql(connectionString));

// Services
builder.Services.AddScoped<IRequestsService, RequestsService>();

// CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend", policy =>
    {
        policy
            .WithOrigins("http://localhost:3000", "http://localhost:5173")
            .AllowAnyMethod()
            .AllowAnyHeader()
            .AllowCredentials();
    });
});

var app = builder.Build();

// Auto-create schema on startup (POC — use EF migrations in production)
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    db.Database.EnsureCreated();
}

// Swagger (available in all environments for POC)
app.UseSwagger();
app.UseSwaggerUI(c =>
{
    c.SwaggerEndpoint("/swagger/v1/swagger.json", "Request Management System API v1");
    c.RoutePrefix = "api/docs";
});

app.UseCors("AllowFrontend");
app.MapControllers();

// Default port 3001
var port = builder.Configuration["PORT"] ?? "3001";
app.Run($"http://0.0.0.0:{port}");
