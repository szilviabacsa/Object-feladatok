const orak = {
    hetfo: {
        '1': 'matek',
        '2': 'töri',
        '3': 'tesi',
        '4': 'fizika',
        '5': 'irodalom',
    },
    kedd: {
        1: 'matek',
        2: 'töri',
        3: 'tesi',
        4: 'fizika',
        5: 'irodalom',
    },
    szerda: {
        1: 'matek',
        2: 'töri',
        3: 'tesi',
        4: 'fizika',
        5: 'irodalom',
    },
    csutortok: {
        1: 'matek',
        2: 'töri',
        3: 'tesi',
        4: 'fizika',
        5: 'irodalom',
    },
    pentek: {
        1: 'matek',
        2: 'töri',
        3: 'tesi',
        4: 'fizika',
        5: 'irodalom',
    },
}

for (const nap in orak) {
    console.log(`\t${nap}:`)
    for (const ora in nap) {
        console.log(`${ora}. ${nap[ora]}`)
    }
}