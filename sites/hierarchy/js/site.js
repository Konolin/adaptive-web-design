// Small extras. The text of the page is complete without them:
// their controls are hidden in the HTML and only shown from here.
(function () {
  'use strict';

  /* 1. Ten dots, five shapes */
  var shapes = {
    pyramid: {
      dots: [[300, 50], [245, 155], [355, 155], [190, 260], [300, 260], [410, 260], [135, 365], [245, 365], [355, 365], [465, 365]],
      note: 'The one we all know: one at the top and more in every row below.'
    },
    ladder: {
      dots: [[220, 35], [380, 35], [220, 121], [380, 121], [220, 207], [380, 207], [220, 293], [380, 293], [220, 379], [380, 379]],
      note: 'A ladder: you can be on more than one step at the same time.'
    },
    family: {
      dots: [[240, 70], [360, 70], [105, 230], [235, 230], [365, 230], [495, 230], [105, 350], [235, 350], [365, 350], [495, 350]],
      note: 'A family: two parents and their children. Nobody had to fight to be the leader.'
    },
    loop: {
      dots: [[300, 45], [394, 76], [452, 156], [452, 254], [394, 334], [300, 365], [206, 334], [148, 254], [148, 156], [206, 76]],
      note: 'A loop: everyone is above someone else, so nobody is really first.'
    },
    tree: {
      dots: [[300, 380], [300, 280], [160, 190], [300, 170], [440, 190], [70, 85], [185, 60], [300, 50], [415, 60], [530, 85]],
      note: 'A tree: the most important one is at the bottom, and the others grow from it.'
    }
  };

  var figure = document.getElementById('dots');
  var picker = document.getElementById('shape-picker');
  if (figure && picker) {
    var circles = figure.querySelectorAll('circle');
    var links = figure.querySelectorAll('.links');
    var note = document.getElementById('shape-note');
    var start = shapes.pyramid.dots;

    picker.addEventListener('change', function (event) {
      var name = event.target.value;
      shapes[name].dots.forEach(function (to, i) {
        circles[i].style.transform = 'translate(' + (to[0] - start[i][0]) + 'px, ' + (to[1] - start[i][1]) + 'px)';
      });
      links.forEach(function (group) {
        group.classList.toggle('is-on', group.id === 'links-' + name);
      });
      note.textContent = shapes[name].note;
      figure.setAttribute('aria-label', 'Ten dots. ' + shapes[name].note);
    });
    picker.hidden = false;
  }

  /* 2. The squint test */
  var startButton = document.getElementById('squint-start');
  var bar = document.getElementById('squint-bar');
  if (startButton && bar) {
    var stopButton = document.getElementById('squint-stop');
    var squint = function (on) {
      document.body.classList.toggle('squint', on);
      bar.hidden = !on;
      (on ? stopButton : startButton).focus({ preventScroll: true });
    };
    startButton.addEventListener('click', function () { squint(true); });
    stopButton.addEventListener('click', function () { squint(false); });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !bar.hidden) { squint(false); }
    });
    startButton.hidden = false;
  }

  /* 3. A poster and five design tools */
  var lab = document.getElementById('poster-lab');
  if (lab) {
    var poster = document.getElementById('poster');
    var posterNote = document.getElementById('poster-note');
    var toolBoxes = lab.querySelectorAll('input');
    var badOrder = ['.p-small', '.p-free', '.p-title', '.p-time'];
    var goodOrder = ['.p-title', '.p-time', '.p-free', '.p-small'];

    var paint = function () {
      var used = [];
      toolBoxes.forEach(function (box) {
        poster.classList.toggle('has-' + box.value, box.checked);
        if (box.checked) { used.push(box.value); }
      });
      (used.indexOf('position') >= 0 ? goodOrder : badOrder).forEach(function (line) {
        poster.appendChild(poster.querySelector(line));
      });
      if (!used.length) {
        posterNote.textContent = 'Everything looks the same. What do you read first?';
      } else if (used.length === toolBoxes.length) {
        posterNote.textContent = 'You used all five tools. Do you need all of them, or are two or three enough?';
      } else {
        var last = used.pop();
        posterNote.textContent = 'You used ' + (used.length ? used.join(', ') + ' and ' : 'only ') + last + '. What do you read first now?';
      }
    };

    lab.addEventListener('change', paint);
    toolBoxes.forEach(function (box) { box.checked = false; });
    paint();
    lab.hidden = false;
  }

  /* Storage can be blocked, for example in private windows: then nothing is remembered */
  var store = {
    get: function (key) { try { return localStorage.getItem(key); } catch (e) { return null; } },
    set: function (key, value) { try { localStorage.setItem(key, value); } catch (e) { /* not saved */ } }
  };

  /* 4. Light or dark */
  var themeButton = document.getElementById('theme-button');
  if (themeButton) {
    var systemDark = window.matchMedia('(prefers-color-scheme: dark)');
    var isDark = function () {
      var chosen = document.documentElement.dataset.theme;
      return chosen ? chosen === 'dark' : systemDark.matches;
    };
    var nameButton = function () { themeButton.textContent = isDark() ? 'Light mode' : 'Dark mode'; };
    themeButton.addEventListener('click', function () {
      var next = isDark() ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      store.set('theme', next);
      nameButton();
    });
    systemDark.addEventListener('change', nameButton);
    nameButton();
    themeButton.hidden = false;
  }

  /* 5. Your own order of importance */
  var turn = document.getElementById('turn');
  if (turn) {
    var LIMIT = 7;
    var defaults = ['Friends', 'Sleep', 'Work', 'Music'];
    var myForm = document.getElementById('my-form');
    var myInput = document.getElementById('my-input');
    var myList = document.getElementById('my-list');
    var myNote = document.getElementById('my-note');
    var things = defaults.slice();
    try {
      var saved = JSON.parse(store.get('my-hierarchy'));
      if (Array.isArray(saved)) {
        things = saved.filter(function (x) { return typeof x === 'string'; }).slice(0, LIMIT);
      }
    } catch (e) { /* unreadable: keep the defaults */ }

    var actions = [['up', '\u2191', 'Move up: '], ['down', '\u2193', 'Move down: '], ['remove', '\u00d7', 'Remove: ']];

    var draw = function (message) {
      myList.textContent = '';
      things.forEach(function (thing, i) {
        var item = document.createElement('li');
        var name = document.createElement('span');
        name.className = 'thing';
        name.textContent = thing;
        item.appendChild(name);
        actions.forEach(function (action) {
          var button = document.createElement('button');
          button.type = 'button';
          button.className = 'btn btn-line';
          button.dataset.action = action[0];
          button.textContent = action[1];
          button.setAttribute('aria-label', action[2] + thing);
          button.disabled = (action[0] === 'up' && i === 0) || (action[0] === 'down' && i === things.length - 1);
          item.appendChild(button);
        });
        myList.appendChild(item);
      });
      myNote.textContent = message || (things.length
        ? things[0] + ' is first, so it is the biggest. The others get smaller.'
        : 'Your list is empty. Add something.');
      store.set('my-hierarchy', JSON.stringify(things));
    };

    myForm.addEventListener('submit', function (event) {
      event.preventDefault();
      var thing = myInput.value.trim();
      var known = things.some(function (x) { return x.toLowerCase() === thing.toLowerCase(); });
      if (!thing) {
        draw('Type a word first.');
      } else if (known) {
        draw(thing + ' is already in your list.');
      } else if (things.length >= LIMIT) {
        draw('You have ' + LIMIT + ' already. Remove one before you add another.');
      } else {
        things.push(thing);
        myInput.value = '';
        draw(thing + ' is now number ' + things.length + '. You can move it up or down.');
      }
      myInput.focus();
    });

    myList.addEventListener('click', function (event) {
      var button = event.target.closest('button');
      if (!button) { return; }
      var action = button.dataset.action;
      var from = Array.prototype.indexOf.call(myList.children, button.closest('li'));
      var thing = things.splice(from, 1)[0];
      if (action === 'remove') {
        draw();
        myInput.focus();
        return;
      }
      var to = action === 'up' ? from - 1 : from + 1;
      things.splice(to, 0, thing);
      draw();
      var row = myList.children[to];
      var same = row.querySelector('[data-action="' + action + '"]');
      (same.disabled ? row.querySelector('button:not(:disabled)') : same).focus();
    });

    document.getElementById('my-reset').addEventListener('click', function () {
      things = defaults.slice();
      draw();
    });

    /* 6. What shape is it? */
    var options = ['Pyramid', 'Ladder', 'Family', 'Loop', 'Tree'];
    var questions = [
      ['Rock, paper, scissors', 'Loop', 'Each one beats another one, so there is no winner.'],
      ['Bronze, silver and gold ranks in a game', 'Ladder', 'You go up step by step, and you can also go back down.'],
      ['A wolf pack in the wild', 'Family', 'It is usually two parents and their children.'],
      ['The folders on your computer', 'Tree', 'There is one main folder, and all the others are inside it.'],
      ['Spring, summer, autumn, winter', 'Loop', 'After winter comes spring again, so none of them is really first.']
    ];
    var count = document.getElementById('quiz-count');
    var question = document.getElementById('quiz-question');
    var answers = document.getElementById('quiz-answers');
    var feedback = document.getElementById('quiz-feedback');
    var next = document.getElementById('quiz-next');
    var at = 0;
    var score = 0;

    var ask = function () {
      count.textContent = 'Question ' + (at + 1) + ' of ' + questions.length;
      question.textContent = questions[at][0];
      feedback.textContent = '';
      next.hidden = true;
      answers.textContent = '';
      options.forEach(function (option) {
        var button = document.createElement('button');
        button.type = 'button';
        button.className = 'btn btn-line';
        button.textContent = option;
        answers.appendChild(button);
      });
    };

    answers.addEventListener('click', function (event) {
      var button = event.target.closest('button');
      if (!button || button.disabled) { return; }
      var right = questions[at][1];
      var isRight = button.textContent === right;
      if (isRight) { score += 1; }
      answers.querySelectorAll('button').forEach(function (b) {
        b.disabled = true;
        if (b.textContent === right) { b.classList.add('is-right'); }
      });
      if (!isRight) { button.classList.add('is-wrong'); }
      feedback.textContent = (isRight ? 'Yes, a ' : 'No, it is a ') + right.toLowerCase() + '. ' + questions[at][2];
      next.textContent = at < questions.length - 1 ? 'Next question' : 'See the result';
      next.hidden = false;
      next.focus({ preventScroll: true });
    });

    next.addEventListener('click', function () {
      if (at < questions.length - 1) {
        at += 1;
        ask();
      } else if (at === questions.length - 1) {
        at += 1;
        count.textContent = 'Your result';
        question.textContent = score + ' of ' + questions.length + ' right';
        answers.textContent = '';
        feedback.textContent = 'The pyramid was never the right answer. Did you notice?';
        next.textContent = 'Play again';
      } else {
        at = 0;
        score = 0;
        ask();
      }
      question.focus({ preventScroll: true });
    });

    draw();
    ask();
    turn.hidden = false;
    document.getElementById('turn-link').hidden = false;
  }
}());
