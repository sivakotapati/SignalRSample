using Microsoft.AspNetCore.SignalR;

namespace SignalRSample.Hubs
{
    public class DeathlyHallowsHub : Hub
    {
        public async Task<Dictionary<string, int>> GetRaceStatus()
        {
            return await Task.FromResult(StaticDetails.DeathlyHallowRace);
        }        
    }
}
