// WRITE YOUR JS CODE HERE(API)
let launchesBtn=document.querySelector("#launchesBtn");
let planetsBtn=document.querySelector("#planetsBtn");
let todayBtn=document.querySelector("#todayBtn")

let todaySpace=document.getElementById("today-in-space");
let launchSec=document.getElementById("launches");
let planetSec=document.getElementById("planets");

function showToday(){
    todayBtn.addEventListener("click",function(){
        todayBtn.classList.remove("text-slate-300","hover:bg-slate-800")
        todayBtn.classList.add("bg-blue-500/10","text-blue-400")

        launchesBtn.classList.add("text-slate-300","hover:bg-slate-800")
        launchesBtn.classList.remove("bg-blue-500/10","text-blue-400")

        planetsBtn.classList.add("text-slate-300","hover:bg-slate-800")
        planetsBtn.classList.remove("bg-blue-500/10","text-blue-400")

        todaySpace.classList.remove("hidden");
        launchSec.classList.add("hidden");
        planetSec.classList.add("hidden");

    })
}
showToday()
function showLaunch(){
    launchesBtn.addEventListener("click",function(){
        
        todayBtn.classList.add("text-slate-300","hover:bg-slate-800")
        todayBtn.classList.remove("bg-blue-500/10","text-blue-400")

        launchesBtn.classList.remove("text-slate-300","hover:bg-slate-800")
        launchesBtn.classList.add("bg-blue-500/10","text-blue-400")

        planetsBtn.classList.add("text-slate-300","hover:bg-slate-800")
        planetsBtn.classList.remove("bg-blue-500/10","text-blue-400")


        todaySpace.classList.add("hidden");
        launchSec.classList.remove("hidden");
        planetSec.classList.add("hidden");
    })
}
showLaunch()
function showPlanet(){
    planetsBtn.addEventListener("click",function(){

        todayBtn.classList.add("text-slate-300","hover:bg-slate-800")
        todayBtn.classList.remove("bg-blue-500/10","text-blue-400")

        launchesBtn.classList.add("text-slate-300","hover:bg-slate-800")
        launchesBtn.classList.remove("bg-blue-500/10","text-blue-400")

        planetsBtn.classList.remove("text-slate-300","hover:bg-slate-800")
        planetsBtn.classList.add("bg-blue-500/10","text-blue-400")



        todaySpace.classList.add("hidden");
        launchSec.classList.add("hidden");
        planetSec.classList.remove("hidden");
        
    })
}
showPlanet()

// call   API (show today image)
async function getData(api_key) {
  try {
    let response = await fetch(`https://api.nasa.gov/planetary/apod?api_key=${api_key}`, {method: "GET"});
    let data = await response.json();
    console.log(data);

    
    const apodImage = document.getElementById("apod-image");
    apodImage.src = data.url;
    console.log(apodImage.src)
    document.getElementById("apod-title").innerHTML = data.title;
    document.getElementById("apod-date-detail").innerHTML = data.date;
    document.getElementById("apod-explanation").innerHTML = data.explanation;
    document.getElementById("apod-date-info").innerHTML = data.date;
    document.getElementById("apod-date").innerHTML = data.date;
    document.getElementById("apod-date-input").innerHTML = data.date;

    
  } catch (error) {
    console.error("Error fetching");
  }
}
getData("egPSmvjdFR2FTbd50DPtDCI0Bsoah8kw2Wayt89P");




let planetsData = []; 

async function getLaunches() {
  try {
    let response = await fetch(
      "https://ll.thespacedevs.com/2.3.0/launches/upcoming/?limit=10"
    );
    let data = await response.json();

    if (!data.results) {
      console.error("No results", data);
      return;
    }

    let launchesData = data.results;
    console.log(launchesData)
    let cartona = "";
    


    launchesData.forEach((launch) => {
      cartona += `
        <div class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer">
          <div class="relative h-40 bg-slate-900/50 flex items-center justify-center launchImagessSec">
            <img src="${launch.image.image_url || "assets/images/launch-placeholder.png"}" 
                 alt="${launch.name}" class="launchImage">
            <div class="absolute top-3 right-3">
              <span class="px-3 py-1 bg-blue-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold">
                TBD
              </span>
            </div>
          </div>
          <div class="p-5">
            <div class="mb-3">
              <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
                ${launch.name}
              </h4>
              <p class="text-sm text-slate-400 flex items-center gap-2">
                <i class="fas fa-building text-xs"></i>
                ${launch.launch_service_provider?.name }
              </p>
            </div>
            <div class="space-y-2 mb-4">
              <div class="flex items-center gap-2 text-sm">
                <i class="fas fa-calendar text-slate-500 w-4"></i>
                <span class="text-slate-300">${launch.net }</span>
              </div>
              <div class="flex items-center gap-2 text-sm">
                <i class="fas fa-clock text-slate-500 w-4"></i>
                <span class="text-slate-300">TBD</span>
              </div>
              <div class="flex items-center gap-2 text-sm">
                <i class="fas fa-rocket text-slate-500 w-4"></i>
                <span class="text-slate-300">${launch.rocket?.configuration?.name }</span>
              </div>
              <div class="flex items-center gap-2 text-sm">
                <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                <span class="text-slate-300 line-clamp-1">${launch.pad?.location?.name }</span>
              </div>
            </div>
            <div class="flex items-center gap-2 pt-4 border-t border-slate-700">
              <button class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold"
                      onclick="window.open('${launch.url}', '_blank')">
                Details
              </button>
              <button class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
                <i class="far fa-heart"></i>
              </button>
            </div>
          </div>
        </div>
      `;
    });

    document.getElementById("launches-grid").innerHTML = cartona;

    let featured=launchesData[0]
    let featuredCartona = `
      <div class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all">
        <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
          <div class="flex flex-col justify-between">
            <div>
              <h3 class="text-3xl font-bold mb-3 leading-tight">${featured.name}</h3>
              <div class="flex items-center gap-2 text-slate-400 mb-4">
                <i class="fas fa-building"></i>
                <span>${featured.launch_service_provider?.name}</span>
              </div>
              <div class="inline-flex items-center gap-3 px-6 py-3 bg-linear-to-r from-blue-500/20 to-purple-500/20 rounded-xl mb-6">
                <i class="fas fa-clock text-2xl text-blue-400"></i>
                <div>
                  <p class="text-2xl font-bold text-blue-400">
                    ${Math.max(0, Math.floor((new Date(featured.net) - new Date()) / (1000*60*60*24)))}
                  </p>
                  <p class="text-xs text-slate-400">Days Until Launch</p>
                </div>
              </div>
              <div class="grid xl:grid-cols-2 gap-4 mb-6">
                <div class="bg-slate-900/50 rounded-xl p-4">
                  <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                    <i class="fas fa-calendar"></i> Launch Date
                  </p>
                  <p class="font-semibold">${new Date(featured.net).toDateString()}</p>
                </div>
                <div class="bg-slate-900/50 rounded-xl p-4">
                  <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                    <i class="fas fa-clock"></i> Launch Time
                  </p>
                  <p class="font-semibold">${new Date(featured.net).toLocaleTimeString("en-US",{timeZone:"UTC"})} UTC</p>
                </div>
<div class="bg-slate-900/50 rounded-xl p-4">
                  <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                    <i class="fas fa-map-marker-alt"></i> Location
                  </p>
                  <p class="font-semibold">${featured.pad?.location?.name}</p>
                </div>
                <div class="bg-slate-900/50 rounded-xl p-4">
                  <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                    <i class="fas fa-globe"></i> Country
                  </p>
                  <p class="font-semibold">${featured.pad?.location?.country_code }</p>
                </div>
              </div>
              <p class="text-slate-300 leading-relaxed mb-6">
                ${featured.mission?.description }
              </p>
            </div>
            <button class="px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2"
                    onclick="window.open('${featured.url}', '_blank')">
              <i class="fas fa-info-circle"></i> View Full Details
            </button>
          </div>
          <div class="relative">
            <div class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50">
              <img src="${featured.image.image_url || "assets/images/launch-placeholder.png"}" 
                   alt="${featured.name}" class="w-full h-full object-cover">
              <div class="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"></div>
            </div>
          </div>
        </div>
      </div>
    `;
    document.getElementById("featured-launch").innerHTML = featuredCartona;



  } catch (error) {
    console.error("Error:", error);
  }
}

 getLaunches()

