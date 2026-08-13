export interface Game {
  name: string
  publisher: string
  emoji: string
  tag?: string
}

export const popularGames: Game[] = [
  { name: 'Roblox', publisher: 'Roblox Corporation', emoji: '🧱', tag: 'HOT' },
  { name: 'Honor of Kings', publisher: 'Tencent Games', emoji: '⚔️' },
  { name: 'Mobile Legends', publisher: 'Moonton', emoji: '🛡️', tag: 'HOT' },
  { name: 'Free Fire', publisher: 'Garena', emoji: '🔥' },
  { name: 'PUBG Mobile', publisher: 'Tencent Games', emoji: '🎯' },
  { name: 'Growtopia', publisher: 'Ubisoft Entertainment', emoji: '🌱' }
]

export const gameGrid: Game[] = [
  { name: 'Growtopia', publisher: 'Ubisoft Entertainment', emoji: '🌱' },
  { name: 'Whiteout Survival', publisher: 'Century Games Pte. Ltd.', emoji: '❄️' },
  { name: 'AU2 Mobile', publisher: 'AU Dance', emoji: '💃' },
  { name: 'Farlight 84', publisher: 'FARLIGHT', emoji: '🚀' },
  { name: 'Teamfight Tactics', publisher: 'Riot Games', emoji: '♟️' },
  { name: 'Black Clover M', publisher: 'Garena', emoji: '🍀' },
  { name: 'Hatsune Miku CS', publisher: 'Sega', emoji: '🎤' },
  { name: 'Blood Strike', publisher: 'Wizard Games Global', emoji: '🔫' },
  { name: 'PSO2 New Genesis', publisher: 'SEGA of America', emoji: '⚡' },
  { name: 'Punishing: Gray Raven', publisher: 'Kuro Technology', emoji: '🐦' },
  { name: 'Astral Guardians', publisher: 'Eyougame', emoji: '🛰️' },
  { name: 'Eggy Party', publisher: 'NetEase Games', emoji: '🥚' }
]

export const categories = ['Top Up', 'Voucher', 'Pulsa', 'Hiburan'] as const

export const stats = [
  { value: '500+', label: 'Game & Voucher' },
  { value: '0', label: 'Menit Delay' },
  { value: '24', label: 'Jam Nonstop' }
]
