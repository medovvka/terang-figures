export function markCurrentPage() {
  const page = document.body.dataset.page;
  const link = document.querySelector(`a[data-nav="${page}"]`);
  if (link) link.setAttribute("aria-current", "page");
}
