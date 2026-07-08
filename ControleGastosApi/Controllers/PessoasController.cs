using ControleGastosApi.Data;
using ControleGastosApi.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ControleGastosApi.Controllers;

[ApiController]
[Route("api/[controller]")]

public class PessoasController : ControllerBase
{
    private readonly AppDbContext _context;
    public PessoasController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public IActionResult Listar()
    {
        var pessoas = _context.Pessoas.ToList();
        return Ok(pessoas); 
    }

    [HttpPost]
    public IActionResult Criar([FromBody] Pessoa pessoa)
    {
        _context.Pessoas.Add(pessoa);
        _context.SaveChanges();
        return Ok(pessoa);
    }

    [HttpDelete("{id}")]
    public IActionResult Deletar(int id)
    {
        var pessoa = _context.Pessoas.Find(id);
        if (pessoa == null) return NotFound("Pessoa não encontrada.");

        _context.Pessoas.Remove(pessoa);
        _context.SaveChanges();
        
        return Ok("Pessoa e suas transações foram deletadas.");
    }

    [HttpGet("totais")]
    public IActionResult ConsultaTotais()
    {
        var pessoas = _context.Pessoas.Include(p => p.Transacoes).ToList();
        var relatorioPessoas = pessoas.Select(p => new
        {
            p.Nome,
            TotalReceitas = p.Transacoes.Where(t => t.Tipo.ToLower() == "receita").Sum(t => t.Valor),
            TotalDespesas = p.Transacoes.Where(t => t.Tipo.ToLower() == "despesa").Sum(t => t.Valor),
            Saldo = p.Transacoes.Where(t => t.Tipo.ToLower() == "receita").Sum(t => t.Valor) - 
                    p.Transacoes.Where(t => t.Tipo.ToLower() == "despesa").Sum(t => t.Valor)
        }).ToList();

        var totalGeralReceitas = relatorioPessoas.Sum(p => p.TotalReceitas);
        var totalGeralDespesas = relatorioPessoas.Sum(p => p.TotalDespesas);
        var saldoGeral = totalGeralReceitas - totalGeralDespesas;

        return Ok(new
        {
            Pessoas = relatorioPessoas,
            TotalGeral = new
            {
                Receitas = totalGeralReceitas,
                Despesas = totalGeralDespesas,
                SaldoLiquido = saldoGeral
            }
        });
    }
}