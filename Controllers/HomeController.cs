using System.Diagnostics;
using SignalRSample.Hubs;
using SignalRSample.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.SignalR;

namespace SignalRSample.Controllers
{
    public class HomeController : Controller
    {
        private readonly ILogger<HomeController> _logger;
        private readonly IHubContext<DeathlyHallowsHub> _deathlyHallowHub;

        public HomeController(ILogger<HomeController> logger, IHubContext<DeathlyHallowsHub> deathlyHallowHub)
        {
            _logger = logger;
            _deathlyHallowHub = deathlyHallowHub;
        }

        public IActionResult Index()
        {
            return View();
        }

        public async Task<IActionResult> DeathlyHallows(string type)
        {
            if(StaticDetails.DeathlyHallowRace.ContainsKey(type))
            {
                StaticDetails.DeathlyHallowRace[type]++;
                await _deathlyHallowHub.Clients.All.SendAsync("updateDeathlyHallowCount", 
                    StaticDetails.DeathlyHallowRace[StaticDetails.Cloak],
                    StaticDetails.DeathlyHallowRace[StaticDetails.Stone],
                    StaticDetails.DeathlyHallowRace[StaticDetails.Wand]);
            }
            return Accepted();
        }

        public IActionResult Privacy()
        {
            return View();
        }

        [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
        public IActionResult Error()
        {
            return View(new ErrorViewModel { RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier });
        }
    }
}
