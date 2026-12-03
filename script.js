document.getElementById('go').addEventListener('click', () => {
	alert('You built this!');
});

var side = 1

function ResetGame() {
	location.reload()
}

function IsGameOver() {
	return document.getElementById('header').innerHTML == 'GAME OVER'
}

function UpdateButton() {
	document.getElementById('reset').innerHTML = (IsGameOver() ? 'New Game' : 'Reset Game')
}

function CheckTile(id) {
	const element = document.getElementById('t-' + id)
	if (element.innerHTML == '') {
		return false
	}
	else {
		return true
	}
}

function GetTileOwner(id) {
	const element = document.getElementById('t-' + id)
	if (element.innerHTML.includes('>O<')) {
		console.log(id, 0)
		return 0
	}
	else if (element.innerHTML.includes('>X<')) {
		console.log(id, 1)
		return 1
	}
	else {
		return -1
	}
}

function CheckForWin() {
	console.log('Checking for win...')

	const rowStarts = [1, 4, 7]
	const columnStarts = [1, 2, 3]
	var winner = -1

	for (let row of rowStarts) {
		if (winner < 0) {
			var count1 = 0
			var count2 = 0
			for (let i = 0; i < 3; i++) {
				if (CheckTile(row + i)) {
					var owner = GetTileOwner(row + i)
					if (owner == 1) {
						count1 += 1
					} else if (owner == 0) {
						count2 += 1
					}
				}
			}
			if ((count1 == 3) || (count2 == 3)) {
				winner = GetTileOwner(row)
			}
		}
	}

	for (let column of columnStarts) {
		if (winner < 0) {
			var count1 = 0
			var count2 = 0
			for (let i = 0; i < 3; i++) {
				if (CheckTile(column + (i * 3))) {
					var owner = GetTileOwner(column + (i * 3))
					if (owner == 1) {
						count1 += 1
					} else if (owner == 0) {
						count2 += 1
					}
				}
			}
			if ((count1 == 3) || (count2 == 3)) {
				winner = GetTileOwner(column)
			}
		}
	}

	if (winner < 0) {
		var count1 = 0
		var count2 = 0
		for (let i = 0; i < 3; i++) {
			if (CheckTile(1 + (i * 4))) {
				var owner = GetTileOwner(1 + (i * 4))
				if (owner == 1) {
					count1 += 1
				} else if (owner == 0) {
					count2 += 1
				}
			}
		}
		if ((count1 == 3) || (count2 == 3)) {
			winner = GetTileOwner(1)
		}
	}

	if (winner < 0) {
		var count1 = 0
		var count2 = 0
		for (let i = 0; i < 3; i++) {
			if (CheckTile(3 + (i * 2))) {
				var owner = GetTileOwner(3 + (i * 2))
				if (owner == 1) {
					count1 += 1
				} else if (owner == 0) {
					count2 += 1
				}
			}
		}
		if ((count1 == 3) || (count2 == 3)) {
			winner = GetTileOwner(3)
		}
	}


	if (winner >= 0) {
		var lastSide = side
		if (lastSide == 0) {
			lastSide = 1
		}
		else {
			lastSide = 0
		}
		var winTxt = 'Player ' + (lastSide + 1) + ' Wins'
		document.getElementById('header').innerHTML = 'GAME OVER'
		document.getElementById('turnText').innerHTML = winTxt
	}
	else {
		var fills = 0
		for (let i = 1; i < 9; i++) {
			if (CheckTile(i)) {
				fills += 1
			}
		}
		if (fills == 9) {
			document.getElementById('header').innerHTML = 'GAME OVER'
			document.getElementById('turnText').innerHTML = "It's a draw!"
		}
	}

	UpdateButton()

}

function UpdateSide() {
	const curSide = side || 0
	document.getElementById('turnText').innerHTML = 'Player ' + (curSide + 1) + "'s Turn"
}

function Switch() {
	if (side == 1) {
		side = 0
	}
	else {
		side = 1
	}
	UpdateSide()
}

function GetLabel() {
	if (side == 1) {
		return 'O'
	}
	else {
		return 'X'
	}
}

function TapTile(id) {
	var curSide = side || 0
	const tile = document.getElementById('t-' + id)
	tile.innerHTML = '<p class="p' + curSide + '">' + GetLabel() + '</p>'
	Switch()
	CheckForWin()
}

function Tap1() { TapTile(1) }
function Tap2() { TapTile(2) }
function Tap3() { TapTile(3) }
function Tap4() { TapTile(4) }
function Tap5() { TapTile(5) }
function Tap6() { TapTile(6) }
function Tap7() { TapTile(7) }
function Tap8() { TapTile(8) }
function Tap9() { TapTile(9) }

function LoadGrid() {

	var content = ''

	for (let i = 0; i < 9; i++) {
		const num = i + 1
		content += '<button onmousedown="Tap' + num + '()" id="t-' + num + '" class="tile"></button>'
	}

	document.getElementById('grid').innerHTML += content
	UpdateButton()
}

function LoadData() {
	UpdateSide()
	LoadGrid()
}
