function canVote(age) {
  if(age >= 18) {
    return true;
  } else {
    return false;
  }
}

if(canVote(17)) {
  console.log("Yes, you can vote");
} else {
  console.log("No, you cannot vote currently");
}