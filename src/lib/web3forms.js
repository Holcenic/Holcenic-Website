const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

export async function submitWeb3Form(fields) {
  const accessKey = process.env.REACT_APP_WEB3FORMS_ACCESS_KEY?.trim();

  if (!accessKey || accessKey === "YOUR_ACCESS_KEY_HERE") {
    throw new Error(
      "Form submissions are not configured. Add your Web3Forms access key as REACT_APP_WEB3FORMS_ACCESS_KEY and rebuild the site.",
    );
  }

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 15_000);

  try {
    let response;
    try {
      response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          from_name: "Holcenic Website",
          ...fields,
        }),
        signal: controller.signal,
      });
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        throw new Error("The form service took too long to respond. Please try again.");
      }
      throw new Error("We could not reach the form service. Check your connection and try again.");
    }

    let result;
    try {
      result = await response.json();
    } catch {
      throw new Error("We could not read the form service response. Please try again.");
    }

    if (!response.ok || !result || result.success !== true) {
      throw new Error(
        typeof result?.message === "string"
          ? result.message
          : "We could not send your request. Please try again.",
      );
    }

    return result;
  } finally {
    window.clearTimeout(timeoutId);
  }
}
