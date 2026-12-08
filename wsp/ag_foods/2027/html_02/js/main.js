let request = new XMLHttpRequest();
request.open('GET', requestURL);
request.responseType = 'json';
request.send();

request.onload = function() {
  const prizeData = request.response;
  $("#text_num").innerHTML = prizeData.sweepstakes;
  switch (prizeData.sweepstakes) {
    case 5:
      $("#main").classList.add("en5");
      break;
    case 10:
      $("#main").classList.add("en10");
      break;
    case 15:
      $("#main").classList.add("en15");
      break;
    case 25:
      $("#main").classList.add("en25");
      break;
    case 50:
      $("#main").classList.add("en50");
      break;
    default:
      console.log("Wrong data");
  }
  setTimeout(function(){
    $("#details").classList.remove("invis");
  }, 2000);
}

function $(sel) {
  return document.querySelector(sel);
}