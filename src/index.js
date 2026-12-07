
export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.pathname === "/health") {
      return Response.json({
        status: "ok",
        service: "amlak-monitor",
        timestamp: new Date().toISOString()
      });
    }

    return Response.json(
      { error: "Not Found" },
      { status: 404 }
    );
  },

  async scheduled(controller, env, ctx) {
    console.log("Amlak monitor scheduled run:", {
      scheduledTime: controller.scheduledTime,
      cron: controller.cron
    });
  }
};
