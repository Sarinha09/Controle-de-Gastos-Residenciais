using ControleGastosApi.Data;
using Microsoft.EntityFrameworkCore;
using System.Text.Json.Serialization;

var builder = WebApplication.CreateBuilder(args);

// Configuracao do dbcontext
// SQLite como banco de dados local para persistência dos dados 
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlite("Data Source=gastos.db"));

// CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("PermitirTudo", policy =>
    {
        policy.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader();
    });
});
    
// Registro dos Controllers e configuração do Serializador JSON.
// Evita o erro de loop
builder.Services.AddControllers().AddJsonOptions(options =>
{
    options.JsonSerializerOptions.ReferenceHandler = ReferenceHandler.IgnoreCycles;
});

var app = builder.Build();

// Habilita o uso de CORS
app.UseCors("PermitirTudo");

// Mapeia os endpoints dos controllers
app.MapControllers();

// Inicia a execução do servidor web
app.Run();