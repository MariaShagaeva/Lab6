const commentForm = document.getElementById("comment-form");
const authorInput = document.getElementById("author-input");
const textInput = document.getElementById("text-input");
const charCounter = document.getElementById("char-counter");
const errorBox = document.getElementById("error-box");
const commentsList = document.getElementById("comments-list");
const commentsCounter = document.getElementById("comments-counter");

const comments = [];
let nextCommentId = 1;

function showError(message, invalidField = null) {
  errorBox.textContent = message;
  errorBox.hidden = false;

  authorInput.classList.remove("input-invalid");
  textInput.classList.remove("input-invalid");

  if (invalidField) {
    invalidField.classList.add("input-invalid");
    invalidField.focus();
  }
}

function clearError() {
  errorBox.textContent = "";
  errorBox.hidden = true;
  authorInput.classList.remove("input-invalid");
  textInput.classList.remove("input-invalid");
}

function validateInput(rawAuthor, rawText) {
  const author = rawAuthor.trim();
  const text = rawText.trim();

  if (author.length === 0) {
    return { valid: false, message: "Введите имя автора (от 2 до 30 символов).", field: authorInput };
  }

  if (author.length < 2 || author.length > 30) {
    return {
      valid: false,
      message: `Длина имени должна быть от 2 до 30 символов (сейчас: ${author.length}).`,
      field: authorInput
    };
  }

  if (text.length === 0) {
    return { valid: false, message: "Комментарий не может быть пустым или состоять только из пробелов.", field: textInput };
  }

  if (text.length > 200) {
    return {
      valid: false,
      message: `Комментарий превышает 200 символов (сейчас: ${text.length}).`,
      field: textInput
    };
  }

  return { valid: true, author, text };
}

function formatCurrentTime() {
  return new Date().toLocaleTimeString("ru-RU", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
}

function createCommentElement(item, displayIndex) {
  const card = document.createElement("article");
  card.className = "comment-card";
  card.dataset.id = String(item.id);

  const header = document.createElement("div");
  header.className = "comment-header";

  const meta = document.createElement("div");
  meta.className = "comment-meta";

  const numberBadge = document.createElement("span");
  numberBadge.className = "comment-number";
  numberBadge.textContent = `#${displayIndex}`;

  const authorEl = document.createElement("span");
  authorEl.className = "comment-author";
  authorEl.textContent = item.author;

  const timeEl = document.createElement("span");
  timeEl.className = "comment-time";
  timeEl.textContent = `в ${item.createdAt}`;

  meta.append(numberBadge, authorEl, timeEl);

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "btn-delete";
  deleteBtn.textContent = "Удалить";
  deleteBtn.addEventListener("click", () => {
    deleteComment(item.id);
  });

  header.append(meta, deleteBtn);

  const body = document.createElement("p");
  body.className = "comment-body";
  body.textContent = item.text;

  card.append(header, body);
  return card;
}

function renderComments() {
  commentsList.replaceChildren();
  commentsCounter.textContent = `Всего комментариев: ${comments.length}`;

  if (comments.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "Комментариев пока нет. Будьте первым, кто оставит запись!";
    commentsList.appendChild(empty);
    return;
  }

  const fragment = document.createDocumentFragment();
  comments.forEach((comment, index) => {
    const card = createCommentElement(comment, index + 1);
    fragment.appendChild(card);
  });

  commentsList.appendChild(fragment);
}

function deleteComment(id) {
  const index = comments.findIndex((item) => item.id === id);
  if (index !== -1) {
    comments.splice(index, 1);
    renderComments();
  }
}

textInput.addEventListener("input", () => {
  const trimmedLength = textInput.value.trim().length;
  charCounter.textContent = `${trimmedLength} / 200`;
});

commentForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const result = validateInput(authorInput.value, textInput.value);

  if (!result.valid) {
    showError(result.message, result.field);
    return;
  }

  clearError();

  comments.push({
    id: nextCommentId++,
    author: result.author,
    text: result.text,
    createdAt: formatCurrentTime()
  });

  commentForm.reset();
  charCounter.textContent = "0 / 200";
  renderComments();
});

renderComments();
