// Show or hide the comments section.
const showHideBtn = document.querySelector('.show-hide');
const commentWrapper = document.querySelector('.comment-wrapper');

showHideBtn.addEventListener('click', function () {
  const expanded = commentWrapper.hidden;
  commentWrapper.hidden = !expanded;
  showHideBtn.setAttribute('aria-expanded', String(expanded));
  showHideBtn.textContent = expanded ? 'Hide comments' : 'Show comments';
});

// Add a new comment when the form is submitted.
const form = document.querySelector('.comment-form');
const nameField = document.querySelector('#name');
const commentField = document.querySelector('#comment');
const list = document.querySelector('.comment-container');
const commentStatus = document.querySelector('.comment-status');

form.onsubmit = function (event) {
  event.preventDefault();
  submitComment();
};

function submitComment() {
  const listItem = document.createElement('li');
  const namePara = document.createElement('p');
  const commentPara = document.createElement('p');

  namePara.textContent = nameField.value;
  commentPara.textContent = commentField.value;

  listItem.appendChild(namePara);
  listItem.appendChild(commentPara);
  list.appendChild(listItem);

  nameField.value = '';
  commentField.value = '';
  commentStatus.textContent = 'Comment added.';
}