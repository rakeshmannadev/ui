import { Button } from "@/components/ui/button";
import Spline from "@splinetool/react-spline";
import { motion } from "framer-motion";
export const LoginPage = () => {
  return (
    <div className="w-full h-screen  flex items-center justify-center px-4">
      {/* Background Spline (subtle, behind glass card) */}
      <div className="absolute   z-10 opacity-80 h-screen w-screen overflow-hidden">
        <Spline scene="https://prod.spline.design/z35Tt0KTdVPyII8X/scene.splinecode" />
        {/* <div className="absolute inset-0 bg-primary-to-t from-black/60 to-transparent" /> */}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 w-full max-w-3xl"
      >
        <div className="grid grid-cols-2 justify-center gap-8 items-center">
          {/* Left: Brand + microcopy */}

          {/* Right: Futuristic Login Card */}
          <motion.form
            initial={{ scale: 0.98, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="group relative p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all hover:shadow-primary"
          >
            <div className="flex w-full items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-center">
                  Sign in to your account
                </h3>
                <div className="text-xs opacity-60">
                  Secure — Encrypted · Fast
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="relative">
                <input
                  type="email"
                  placeholder=" "
                  className="w-full p-2 rounded-xl bg-neutral-900 text-white placeholder-transparent peer border border-white/8 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  aria-label="Email"
                />
                <label className="absolute left-4 top-3 text-xs text-neutral-400 peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-3 transition-all">
                  Email
                </label>
              </div>

              <div className="relative">
                <input
                  type="password"
                  placeholder=" "
                  className="w-full p-2 rounded-xl bg-neutral-900 text-white placeholder-transparent peer border border-white/8 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  aria-label="Password"
                />
                <label className="absolute left-4 top-3 text-xs text-neutral-400 peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-3 transition-all">
                  Password
                </label>
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="accent-indigo-500" />
                  <span className="opacity-70">Remember me</span>
                </label>
                <a className="text-indigo-400 hover:underline">
                  Forgot password?
                </a>
              </div>

              <Button
                variant={"default"}
                color="primary"
                type="submit"
                className="w-full py-3 rounded-xl  text-white font-semibold shadow-md hover:scale-[1.01] transition"
              >
                Sign in
              </Button>
            </div>

            {/* subtle floating 3D preview inside card (small Spline iframe) */}
            {/* <div className="absolute -right-8 top-[-48px] w-36 h-36 rounded-2xl overflow-hidden border border-white/6 bg-black/20 hidden md:block">
              <Spline scene="https://prod.spline.design/z35Tt0KTdVPyII8X/scene.splinecode" />
            </div> */}

            <div className="mt-6 text-center text-xs opacity-60">
              By signing in you agree to our terms and privacy policy.
            </div>
          </motion.form>
        </div>
      </motion.div>
    </div>
  );
};
