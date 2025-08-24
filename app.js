const cell0 = document.getElementById('cell-0');
const cell1 = document.getElementById('cell-1');
const cell2 = document.getElementById('cell-2');
const cell3 = document.getElementById('cell-3');
const cell4 = document.getElementById('cell-4');
const cell5 = document.getElementById('cell-5');
const cell6 = document.getElementById('cell-6');
const cell7 = document.getElementById('cell-7');
const cell8 = document.getElementById('cell-8');
const button = document.getElementById('but');
const resetButton = document.getElementById('reset');
const statusText = document.getElementById('status');
const roc = document.getElementById('roc');

let aie = 'O';
let gamer = 'X';

let y1 = 1;
let q1 = {
    cell0: null,
    cell1: null,
    cell2: null,
    cell3: null,
    cell4: null,
    cell5: null,
    cell6: null,
    cell7: null,
    cell8: null
}

console.log(q1.cell0);
console.log(q1.size);

for (let key in q1) {
    console.log(key, q1[key]);
}


function end() {
    let q2 = 0;
    for (let key in q1) {
        if (q1[key] != null) {
            q2++;
        }
    }
    if (q2 == 9) {
        statusText.innerText = 'Игра окончена';
        reset();
    }
}

function reset() {
    y1 = 0;
    q1 = {
        cell0: null,
        cell1: null,
        cell2: null,
        cell3: null,
        cell4: null,
        cell5: null,
        cell6: null,
        cell7: null,
        cell8: null
    };
    console.log('Game reset');
}

function clicked(a, b) {
    if (q1[a] == null) {
        console.log('Cell clicked:', a);
        q1[a] = gamer;
        b.innerText = gamer;
        console.log(a);
    } else {
        console.log('Cell already filled');
    }
}


function nolicked(a, b) {
    if (q1[a] == null) {
        console.log('Cell clicked:', a);
        q1[a] = aie;
        b.innerText = aie;
        console.log(a);
    } else {
        console.log('Cell already filled');
    }
}

function ai() {


    let w5 = gamer;
    let w1 = 0
    let w2 = aie;
    let t1 = 0

    let a, b, c;
    let g = 1;
    while (g == 1) {
        if (w1 == 0) {
            a = 0
            b = 1
            c = 2
        }
        else if (w1 == 1) {
            a = 3
            b = 4
            c = 5
        } else if (w1 == 2) {
            a = 6
            b = 7
            c = 8
        }




        else if (w1 == 3) {
            a = 0
            b = 3
            c = 6
        }
        else if (w1 == 4) {
            a = 1
            b = 4
            c = 7
        } else if (w1 == 5) {
            a = 2
            b = 5
            c = 8
        }



        else if (w1 == 6) {
            a = 0
            b = 4
            c = 8
        } else if (w1 == 7) {
            a = 2
            b = 4
            c = 6
        } else if (w1 == 8 && w2 === aie) {
            w1 = 0;
            w5 = aie;
            w2 = gamer;
            console.log('смена игрока на', gamer);
            continue;
        } else {
            break;
        }

        console.log('w1:', w1);

        if (q1['cell' + a] === w2 && q1['cell' + b] === w2 && q1['cell' + c] == null) {
            console.log("no dut", a);
            const e = 'cell' + c;
            nolicked(e, document.getElementById('cell-' + c));
            g = 0;
            t1 = 1;

            if (w2 === aie) {
                statusText.innerText = 'победа игрока ' + aie;
                reset();
            }
            break;
        } else if (q1['cell' + a] === w2 && q1['cell' + b] == null && q1['cell' + c] === w2) {
            console.log("no dut", a);
            const e = 'cell' + b;
            nolicked(e, document.getElementById('cell-' + b));
            t1 = 1;
            g = 0;

            if (w2 === aie) {
                statusText.innerText = 'победа игрока ' + aie;
                reset();
            }
            break;
        } else if (q1['cell' + a] == null && q1['cell' + b] === w2 && q1['cell' + c] === w2) {
            console.log("no dut", a);
            const e = 'cell' + a;
            nolicked(e, document.getElementById('cell-' + a));
            t1 = 1;
            g = 0;

            if (w2 === aie) {
                statusText.innerText = 'победа игрока ' + aie;
                reset();
            }
            break;
        } else if (q1['cell' + 0] === w2 && q1['cell' + 4] === w5 && q1['cell' + 8] === w2) {
            console.log("AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA", w2);
            const a1 = [1, 2, 3, 5, 6, 7];
            let z = 0;
            for (let i = 0; i < a1.length; i++) {
                const cellKey = 'cell' + a1[i];
                if (q1[cellKey] != null) {
                    z = 1;
                    break;
                }
            }
            if (z == 0) {
                const e = 'cell' + 1;
                console.log('сработало условие 2');
                nolicked(e, document.getElementById('cell-' + 1));
                t1 = 1;
                g = 0;
            }

        } else if (q1['cell' + 2] === w2 && q1['cell' + 4] === w5 && q1['cell' + 6] === w2) {
            console.log("AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA", w2);
            const a1 = [0, 1, 3, 5, 7, 8];
            let z = 0;
            for (let i = 0; i < a1.length; i++) {
                const cellKey = 'cell' + a1[i];
                if (q1[cellKey] != null) {
                    z = 1;
                    break;
                }

            }
            if (z == 0) {
                const e = 'cell' + 1;
                console.log('сработало условие 2');
                nolicked(e, document.getElementById('cell-' + 1));
                t1 = 1;
                g = 0;
            }

        }
        w1++;

    }

    if (t1 == 0) {
        console.log('условия пройдены');
        const emptyCells = [4, 0, 2, 6, 8, 1, 3, 5, 7];
        for (let i = 0; i < emptyCells.length; i++) {
            const cellKey = 'cell' + emptyCells[i];
            if (q1[cellKey] == null) {
                nolicked(cellKey, document.getElementById('cell-' + emptyCells[i]));

                break;
            }
        }
    }
    end();
}


function resetGame() {
    cell0.innerText = '';
    cell1.innerText = '';
    cell2.innerText = '';
    cell3.innerText = '';
    cell4.innerText = '';
    cell5.innerText = '';
    cell6.innerText = '';
    cell7.innerText = '';
    cell8.innerText = '';
    statusText.innerText = 'кресты ';
    reset();
    y1 = 1;
}
resetButton.onclick = function () {
    resetGame();
    aie = 'O';
    gamer = 'X';
    roc.innerText = 'X';
}
button.onclick = function () {
    // ai();
}
roc.onclick = function () {
    if (gamer == 'X') {
        aie = 'X';
        gamer = 'O';
        roc.innerText = 'O';
        resetGame();

        ai();
    } else {
        aie = 'O';
        gamer = 'X';
        roc.innerText = 'X';
        resetGame();

    }
};

cell0.onclick = function () {
    end();
    if (q1.cell0 == null && y1 == 1) {
        clicked('cell0', cell0);
        ai('cell0');

    }
}

cell1.onclick = function () {
    end();
    if (q1.cell1 == null && y1 == 1) {
        clicked('cell1', cell1);
        ai('cell1');
    }
}

cell2.onclick = function () {
    end();
    if (q1.cell2 == null && y1 == 1) {
        clicked('cell2', cell2);
        ai('cell2');
    }

}

cell3.onclick = function () {
    end();
    if (q1.cell3 == null && y1 == 1) {
        clicked('cell3', cell3);
        ai('cell3');
    }

}

cell4.onclick = function () {
    end();
    if (q1.cell4 == null && y1 == 1) {
        clicked('cell4', cell4);
        ai('cell4');
    }
}

cell5.onclick = function () {
    end();
    if (q1.cell5 == null && y1 == 1) {
        clicked('cell5', cell5);
        ai('cell5');
    }
}

cell6.onclick = function () {
    end();
    if (q1.cell6 == null && y1 == 1) {
        clicked('cell6', cell6);
        ai('cell6');
    }
}

cell7.onclick = function () {
    end();
    if (q1.cell7 == null && y1 == 1) {
        clicked('cell7', cell7);
        ai('cell7');
    }
}

cell8.onclick = function () {
    end();
    if (q1.cell8 == null && y1 == 1) {
        clicked('cell8', cell8);
        ai('cell8');
    }
}