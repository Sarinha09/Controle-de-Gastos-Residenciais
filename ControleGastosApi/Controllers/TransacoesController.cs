using ControleGastosApi.Data;
using ControleGastosApi.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ControleGastosApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TransacoesController : ControllerBase
{
    private readonly AppDbContext _context;

    public TransacoesController(AppDbContext context)
    {
        _context = context;
    }


    /// Listagem de Transações
    [HttpGet]
    public IActionResult Listar()
    {
        // Retorna as transações já trazendo os dados da pessoa dona da transação
        var transacoes = _context.Transacoes.Include(t => t.Pessoa).ToList();
        return Ok(transacoes);
    }

    /// Cadastro de Transações
    [HttpPost]
    public IActionResult Criar([FromBody] Transacao transacao)
    {
        // verifica se a pessoa informada existe
        var pessoa = _context.Pessoas.Find(transacao.PessoaId);
        if (pessoa == null)
        {
            return NotFound("Pessoa não encontrada no sistema.");
        }

        // Menores de 18 anos so podem ter despesas
        if (pessoa.Idade < 18 && transacao.Tipo.ToLower() == "receita")
        {
            return BadRequest("Pessoas menores de 18 anos só podem cadastrar despesas."); 
        }

        // Salva no banco de dados
        _context.Transacoes.Add(transacao);
        _context.SaveChanges();

        return Ok(transacao);
    }
}