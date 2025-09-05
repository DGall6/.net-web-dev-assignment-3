const animations = [
  'rotateIn',
  'rotateInDownLeft',
  'rotateInDownRight',
  'rotateInUpLeft',
  'rotateInUpRight',
  'rotateOut',
  'rotateOutDownLeft',
  'rotateOutDownRight',
  'rotateOutUpLeft',
  'rotateOutUpRight',
  'hinge',
  'jackInTheBox',
  'rollIn',
  'rollOut',
  'zoomIn',
  'zoomInDown',
  'zoomInLeft',
  'zoomInRight',
  'zoomInUp',
  'zoomOut',
  'zoomOutDown',
  'zoomOutLeft',
  'zoomOutRight',
  'zoomOutUp',
  'slideInDown',
  'slideInUp',
  'slideInLeft',
  'slideInRight',
  'slideOutDown',
  'slideOutLeft',
  'slideOutRight',
  'slideOutUp'
];

// Made function to check for no checkboxes
// Returns false and exists function if any are checked
// Returns true if none are checked
function noCheckedBoxes(checkBoxElems) {
  for (let i = 0; i < checkBoxElems.length; i++) {
    if (checkBoxElems[i].checked) {
      return false;
    };
  }
  return true;
}

document.addEventListener("DOMContentLoaded", function () {
  const elem = document.getElementById('dob');
  const datepicker = new Datepicker(elem, {
    autohide: true,
    format: 'MM-dd'
  });

  // uncheck all boxes by default (Firefox)
  const checkBoxElems = document.querySelectorAll('.form-check-input');
  checkBoxElems.forEach(c => c.checked = false);

  const header = document.getElementById('head');

  // event listener for check/uncheck
  document.getElementById('checkbox-card').addEventListener('change', function (e) {
    if (e.target.classList.contains('form-check-input')) {
      const elem = document.getElementById(e.target.id + 'Img');
      elem.style.visibility = "visible";
      elem.classList.remove("animate__animated", "animate__bounceInDown", "animate__bounceOutUp");
      e.target.checked ?
        elem.classList.add("animate__animated", "animate__bounceInDown") :
        elem.classList.add("animate__animated", "animate__bounceOutUp");
    };
  });

  const randNum = Math.floor(Math.random() * animations.length);
  header.classList.add(`animate__${animations[randNum]}`);
  console.log(randNum);

  document.getElementById('submit').addEventListener('click', function (e) {
    if (noCheckedBoxes(checkBoxElems)) {
      bootstrap.Toast.getOrCreateInstance(document.getElementById('liveToast')).show();
    } else {
      // Added so it is hidden if the user selects a checbox and submits while toast is still visible
      bootstrap.Toast.getOrCreateInstance(document.getElementById('liveToast')).hide();
    };
  });

  // Check all
  document.getElementById('checkAll').addEventListener('click', function (e) {
    checkBoxElems.forEach(c => c.checked = true);
  });

  // Remove all checks
  document.getElementById('checkNone').addEventListener('click', function (e) {
    checkBoxElems.forEach(c => c.checked = false);
  });

  const checkBoxDivs = document.querySelectorAll('.form-check')

  for (let i = 0; i < checkBoxDivs.length; i++) {
    checkBoxDivs[i].addEventListener('mouseenter', function(e) {
      header.style.color = checkBoxElems[i].id;
    });
    // Revert header to original color on mouse leave
    // (when inspecting the header element says it is slategray)
    checkBoxDivs[i].addEventListener('mouseleave', function(e) {
      header.style.color = 'slategray';
    });
  };
});