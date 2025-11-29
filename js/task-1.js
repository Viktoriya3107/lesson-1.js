const min = Math.floor(Math.random() * (59 - 0) + 0);

let quarter;

if (min >= 0 && min <= 15) {
  quarter = "першу чверть";
} else if (min >= 15 && min <= 30) {
  quarter = "другу чверть";
} else if (min >= 30 && min <= 45) {
  quarter = "третю чверть";
} else {
  quarter = "четверту чверть";
}

alert(`${min} входить в ${quarter}`);


