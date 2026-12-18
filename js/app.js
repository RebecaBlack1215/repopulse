const repository = document.querySelector("#repository");
const statusText = document.querySelector("#status");
const retry = document.querySelector("#retry");

async function loadSample() {
  // 파일을 직접 열면 브라우저가 로컬 JSON 요청을 제한합니다.
  if (location.protocol === "file:") {
    statusText.textContent = "샘플 데이터를 보려면 VS Code에서 Open with Live Server로 열어 주세요.";
    return;
  }

  retry.disabled = true;
  statusText.classList.remove("ready");
  statusText.textContent = "샘플 데이터 확인 중…";
  try {
    const response = await fetch("./data/sample.json", { cache: "no-store" });
    if (!response.ok) throw new Error("HTTP " + response.status);

    const { owner, name } = await response.json();
    const isNonEmptyString = (value) =>
      typeof value === "string" && value.trim().length > 0;

    if (!isNonEmptyString(owner) || !isNonEmptyString(name)) {
      throw new Error("owner와 name은 공백이 아닌 문자를 포함한 문자열이어야 합니다.");
    }

    repository.textContent = owner + " / " + name;
    statusText.textContent = "샘플 데이터 연결 성공";
    statusText.classList.add("ready");
  } catch {
    repository.textContent = "샘플 데이터";
    statusText.textContent = "샘플 데이터를 불러오지 못했습니다. 파일을 확인한 후 다시 확인 버튼을 눌러 주세요.";
  } finally {
    retry.hidden = false;
    retry.disabled = false;
  }
}

retry.addEventListener("click", loadSample);
loadSample();
