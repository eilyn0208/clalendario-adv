function createContent(content = {}) {
  const element = document.createElement("div");
  element.className = "surprise-content";

  switch (content.type) {
    case "image": {
      const image = document.createElement("img");
      image.src = content.src;
      image.alt = content.alt || "";
      element.append(image);
      break;
    }
    case "audio": {
      const audio = document.createElement("audio");
      audio.src = content.src;
      audio.controls = true;
      element.append(audio);
      break;
    }
    case "video": {
      const video = document.createElement("video");
      video.src = content.src;
      video.controls = true;
      video.playsInline = true;
      element.append(video);
      break;
    }
    case "pdf": {
      const frame = document.createElement("iframe");
      frame.className = "surprise-pdf";
      frame.src = content.src;
      frame.title = content.title || "Documento PDF";
      frame.loading = "lazy";

      const link = document.createElement("a");
      link.href = content.src;
      link.textContent = "Abrir el PDF en otra pestaña";
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      element.append(frame, link);
      break;
    }
    case "link": {
      const link = document.createElement("a");
      link.href = content.url;
      link.textContent = content.label || "Abrir enlace";
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      element.append(link);
      break;
    }
    case "coupon": {
      const code = document.createElement("strong");
      code.className = "coupon-code";
      code.textContent = content.code || "";

      const details = document.createElement("p");
      details.className = "coupon-details";
      details.textContent = content.details || "";
      element.append(code, details);
      break;
    }
    case "text":
    default:
      element.textContent = content.text || "";
  }

  return element;
}

export function createSurpriseDialog() {
  const dialog = document.createElement("dialog");
  dialog.className = "surprise-dialog";
  dialog.setAttribute("aria-labelledby", "surprise-title");
  dialog.innerHTML = `
    <div class="card">
      <div class="card-mark" aria-hidden="true">✦</div>
      <p class="card-day"></p>
      <h2 class="surprise-title" id="surprise-title"></h2>
      <div class="surprise-content"></div>
      <button class="close" type="button">Seguir descubriendo</button>
    </div>`;

  dialog.querySelector(".close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });

  return {
    element: dialog,
    open({ day, title, content }) {
      dialog.querySelector(".card-day").textContent = `Día ${day}`;
      dialog.querySelector(".surprise-title").textContent = title;
      dialog.querySelector(".surprise-content").replaceWith(createContent(content));
      dialog.showModal();
    }
  };
}
