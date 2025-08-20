using EstudioVirtualMusica.API.Data;
using EstudioVirtualMusica.API.Services;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

builder.Services.AddScoped<LessonService>();

builder.Services.AddControllers();

var app = builder.Build();

app.UseRouting();
app.UseStaticFiles();

app.MapControllers();

app.Run();
