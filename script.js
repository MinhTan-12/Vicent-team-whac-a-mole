const GAME_SECONDS = 15
const MOLE_TIME = 900
const HOLE_COUNT = 6
const HOLE_IMAGE = 'images/hole.png'
const MOLE_IMAGE = 'images/mole.png'
const HIT_IMAGE = 'images/hit.png'
const SCORES_KEY = 'moleHighScores'
const MOLE_PLAYER_NAME = 'molePlayerName'

const board = document.getElementById('board')
const startButton = document.getElementById('start-button')
const timeText = document.getElementById('time-left')
const hitsText = document.getElementById('hits')
const missesText = document.getElementById('misses')
const scoreList = document.getElementById('score-list')
const noScoresText = document.getElementById('no-scores')
const profileForm = document.getElementById('profile-form')
const nameInput = document.getElementById('name-input')
const gameSection = document.getElementById('game-section')
const scoresSection = document.getElementById('scores-section')
const profileSection = document.getElementById('profile-section')
const gameButton = document.getElementById('game-button')
const scoresButton = document.getElementById('scores-button')
const profileButton = document.getElementById('profile-button')

const holes = []
let moleIndex = -1
let moleIsUp = false
let hitIndex = -1
let hits = 0
let misses = 0
let timeLeft = GAME_SECONDS
let moleTimer
let clockTimer
let playerName = localStorage.getItem(MOLE_PLAYER_NAME) === null ? 'Guest' : localStorage.getItem(MOLE_PLAYER_NAME)

const buildBoard = () => {
  for (let i = 0; i < HOLE_COUNT; i++) {
    const hole = document.createElement('img')
    hole.src = HOLE_IMAGE
    hole.alt = 'Mole hole'
    hole.className = 'hole'
    hole.draggable = false
    hole.addEventListener('click', () => whack(i))
    board.appendChild(hole)
    holes.push(hole)
  }
}

const updateStats = () => {
  timeText.textContent = timeLeft
  hitsText.textContent = hits
  missesText.textContent = misses
}

const showMole = () => {
  if (hitIndex != -1) {
    holes[hitIndex].src = HOLE_IMAGE
    hitIndex = -1
  }

  moleIndex = Math.floor(Math.random() * HOLE_COUNT)
  holes[moleIndex].src = MOLE_IMAGE
  moleIsUp = true
}

const nextMole = () => {
  if (moleIsUp) {
    misses++
    holes[moleIndex].src = HOLE_IMAGE
    moleIsUp = false
  }
  showMole()
  updateStats()
}

const whack = (i) => {
  if (moleIsUp && i === moleIndex) {
    hits++
    holes[i].src = HIT_IMAGE
    moleIsUp = false
    hitIndex = i
    updateStats()
  }
}

const tick = () => {
  timeLeft--
  updateStats()
  if (timeLeft <= 0) {
    endGame()
  }
}

const startGame = () => {
  startButton.disabled = true

  showMole()
  moleTimer = setInterval(nextMole, MOLE_TIME)
  clockTimer = setInterval(tick, 1000)
}

const endGame = () => {
  clearInterval(moleTimer)
  clearInterval(clockTimer)

  let score = hits - misses

  alert(`Game over!\nHits: ${hits}\nMisses: ${misses} \nScore: ${score}`)

  saveScore(playerName, score)
  showScores()

  if (hitIndex !== -1) {
    holes[hitIndex].src = HOLE_IMAGE
    hitIndex = -1
  }
  if (moleIsUp) {
    holes[moleIndex].src = HOLE_IMAGE
    moleIsUp = false
  }
  hits = 0
  misses = 0
  timeLeft = GAME_SECONDS
  updateStats()
  startButton.disabled = false
}

const loadScores = () => {
  const saved = localStorage.getItem(SCORES_KEY)
  return saved === null ? [] : JSON.parse(saved)
}

const saveScore = (name, score) => {
  const scores = loadScores()
  scores.push({ name: name, score: score })
  scores.sort((a, b) => b.score - a.score)
  localStorage.setItem(SCORES_KEY, JSON.stringify(scores))
}

const showScores = () => {
  const scores = loadScores()
  scoreList.innerHTML = ''

  for (let i = 0; i < scores.length; i++) {
    const item = document.createElement('li')
    item.textContent = scores[i].name + ': ' + scores[i].score
    scoreList.appendChild(item)
  }

  if (scores.length > 0) {
    noScoresText.classList.add('hidden')
  } else {
    noScoresText.classList.remove('hidden')
  }
}

buildBoard()
updateStats()
showScores()

const savedName = localStorage.getItem(MOLE_PLAYER_NAME)
if (savedName !== null) {
  nameInput.value = savedName
}

startButton.addEventListener('click', startGame)

profileForm.addEventListener('submit', (event) => {
  event.preventDefault()
  playerName = nameInput.value
  localStorage.setItem(MOLE_PLAYER_NAME, playerName)
})

gameButton.addEventListener('click', () => {
  gameSection.classList.remove('hidden')
  scoresSection.classList.add('hidden')
  profileSection.classList.add('hidden')
  gameButton.classList.add('active')
  scoresButton.classList.remove('active')
  profileButton.classList.remove('active')
})

scoresButton.addEventListener('click', () => {
  gameSection.classList.add('hidden')
  scoresSection.classList.remove('hidden')
  profileSection.classList.add('hidden')
  gameButton.classList.remove('active')
  scoresButton.classList.add('active')
  profileButton.classList.remove('active')
})

profileButton.addEventListener('click', () => {
  gameSection.classList.add('hidden')
  scoresSection.classList.add('hidden')
  profileSection.classList.remove('hidden')
  gameButton.classList.remove('active')
  scoresButton.classList.remove('active')
  profileButton.classList.add('active')
})