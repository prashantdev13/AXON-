public class AxonCore {
    public static String routeTask(String task) {
        if (task == null || task.isBlank()) {
            return "AXON_CORE_IDLE";
        }
        return "AXON_CORE_VERIFIED:" + task.trim();
    }

    public static void main(String[] args) {
        String sample = args.length > 0 ? args[0] : "B2B Pipeline Check";
        System.out.println(routeTask(sample));
    }
}
