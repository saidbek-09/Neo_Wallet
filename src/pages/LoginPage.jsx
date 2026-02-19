import React, { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  LogIn,
  Sparkles,
  Shield,
  Zap,
  ArrowRight,
  Check,
  AlertCircle,
  Chrome,
  Apple,
} from 'lucide-react'
import Button from '../components/ui/Button.jsx'
import Input from '../components/ui/Input.jsx'
import Card from '../components/ui/Card.jsx'
import Badge from '../components/ui/Badge.jsx'
import { cn } from '../lib/utils.js'

export default function LoginPage() {
  const navigate = useNavigate()
  
  // Form state
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  // Floating particles
  const [particles, setParticles] = useState([])

  useEffect(() => {
    // Generate random particles
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      duration: Math.random() * 10 + 10,
      delay: Math.random() * 5,
    }))
    setParticles(newParticles)
  }, [])

  // Demo accounts
  const demoAccounts = [
    {
      email: 'demo@neowallet.com',
      password: 'demo123',
      label: 'Demo User',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      email: 'admin@neowallet.com',
      password: 'admin123',
      label: 'Admin User',
      color: 'from-purple-500 to-pink-500',
    },
  ]

  // Handle login
  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')

    // Validation
    if (!email || !password) {
      setError('Please fill in all fields')
      return
    }

    if (!email.includes('@')) {
      setError('Please enter a valid email')
      return
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      setSuccess(true)
      
      setTimeout(() => {
        navigate('/dashboard')
      }, 1000)
    }, 1500)
  }

  // Quick demo login
  const handleDemoLogin = (account) => {
    setEmail(account.email)
    setPassword(account.password)
    
    setTimeout(() => {
      setIsLoading(true)
      setTimeout(() => {
        setIsLoading(false)
        setSuccess(true)
        setTimeout(() => navigate('/dashboard'), 1000)
      }, 1000)
    }, 500)
  }

  // Social login
  const handleSocialLogin = (provider) => {
    alert(`${provider} login coming soon!`)
  }

  return (
    <div className="min-h-screen w-full bg-darkest relative overflow-hidden flex items-center justify-center p-4">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gradient Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-purple/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-blue/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        
        {/* Floating Particles */}
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute w-1 h-1 bg-white/20 rounded-full animate-float"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              animationDuration: `${particle.duration}s`,
              animationDelay: `${particle.delay}s`,
            }}
          />
        ))}

        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.03)_1px,transparent_1px)] bg-[size:64px_64px]"></div>
      </div>

      {/* Main Content */}
      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <div className="text-center mb-8 animate-slide-down">
          <div className="w-20 h-20 bg-gradient-to-br from-accent-purple to-accent-blue rounded-3xl flex items-center justify-center mx-auto mb-4 animate-float shadow-2xl shadow-accent-purple/50">
            <Sparkles size={40} className="text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2 bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent">
            Welcome Back
          </h1>
          <p className="text-secondary">Sign in to continue to NeoWallet</p>
        </div>

        {/* Login Form */}
        <Card className="p-8 backdrop-blur-xl bg-card/50 border-white/10 shadow-2xl animate-slide-up">
          <form onSubmit={handleLogin} className="space-y-5">
            {/* Error Message */}
            {error && (
              <div className="p-4 bg-error/10 border border-error/20 rounded-xl flex items-center gap-3 animate-shake">
                <AlertCircle size={20} className="text-error flex-shrink-0" />
                <p className="text-sm text-error">{error}</p>
              </div>
            )}

            {/* Success Message */}
            {success && (
              <div className="p-4 bg-success/10 border border-success/20 rounded-xl flex items-center gap-3 animate-scale-in">
                <Check size={20} className="text-success flex-shrink-0" />
                <p className="text-sm text-success">Login successful! Redirecting...</p>
              </div>
            )}

            {/* Email Input */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-white">Email Address</label>
              <Input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                leftIcon={<Mail size={18} />}
                className="bg-elevated/50 backdrop-blur-sm"
                disabled={isLoading || success}
              />
            </div>

            {/* Password Input */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-white">Password</label>
                <Link
                  to="/forgot-password"
                  className="text-xs text-accent-blue hover:text-accent-purple transition-colors"
                >
                  Forgot password?
                </Link>
              </div>
              <Input
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                leftIcon={<Lock size={18} />}
                rightIcon={
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-secondary hover:text-white transition-colors"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                }
                className="bg-elevated/50 backdrop-blur-sm"
                disabled={isLoading || success}
              />
            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer group">
                <div className="relative">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="sr-only"
                    disabled={isLoading || success}
                  />
                  <div className={cn(
                    "w-5 h-5 rounded-md border-2 transition-all",
                    rememberMe 
                      ? "bg-accent-purple border-accent-purple" 
                      : "bg-elevated border-border group-hover:border-accent-purple"
                  )}>
                    {rememberMe && <Check size={14} className="text-white m-auto" />}
                  </div>
                </div>
                <span className="text-sm text-secondary group-hover:text-white transition-colors">
                  Remember me
                </span>
              </label>

              <Badge variant="success" size="sm" className="backdrop-blur-sm">
                <Shield size={12} className="mr-1" />
                Secure
              </Badge>
            </div>

            {/* Login Button */}
            <Button
              type="submit"
              fullWidth
              loading={isLoading}
              disabled={success}
              leftIcon={success ? <Check size={18} /> : <LogIn size={18} />}
              className={cn(
                "py-3 text-base font-semibold transition-all",
                success 
                  ? "bg-success hover:bg-success" 
                  : "bg-gradient-to-r from-accent-purple to-accent-blue hover:shadow-xl hover:shadow-accent-purple/50 hover:scale-[1.02]"
              )}
            >
              {isLoading ? 'Signing in...' : success ? 'Success!' : 'Sign In'}
            </Button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10"></div>
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="px-4 bg-card text-secondary">Or continue with</span>
            </div>
          </div>

          {/* Social Login */}
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => handleSocialLogin('Google')}
              disabled={isLoading || success}
              className="p-3 bg-elevated hover:bg-white/10 border border-border hover:border-accent-purple/30 rounded-xl transition-all hover:scale-105 flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              <span className="text-sm text-white">Google</span>
            </button>

            <button
              onClick={() => handleSocialLogin('Apple')}
              disabled={isLoading || success}
              className="p-3 bg-elevated hover:bg-white/10 border border-border hover:border-accent-purple/30 rounded-xl transition-all hover:scale-105 flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Apple size={20} className="text-white" />
              <span className="text-sm text-white">Apple</span>
            </button>
          </div>

          {/* Demo Accounts */}
          <div className="mt-6 space-y-3">
            <p className="text-xs text-center text-secondary">Quick Demo Login</p>
            <div className="grid grid-cols-2 gap-3">
              {demoAccounts.map((account, index) => (
                <button
                  key={index}
                  onClick={() => handleDemoLogin(account)}
                  disabled={isLoading || success}
                  className={cn(
                    "p-3 rounded-xl transition-all hover:scale-105 relative overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed",
                    "bg-gradient-to-br", account.color
                  )}
                >
                  <div className="absolute inset-0 bg-white/10 group-hover:bg-white/20 transition-all"></div>
                  <div className="relative flex items-center justify-center gap-2">
                    <Zap size={16} className="text-white" />
                    <span className="text-sm font-medium text-white">{account.label}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </Card>

        {/* Sign Up Link */}
        <p className="text-center text-sm text-secondary mt-6 animate-fade-in">
          Don't have an account?{' '}
          <Link
            to="/register"
            className="text-accent-purple hover:text-accent-blue transition-colors font-medium"
          >
            Sign up now
          </Link>
        </p>

        {/* Footer Links */}
        <div className="flex items-center justify-center gap-6 mt-6 text-xs text-muted animate-fade-in">
          <Link to="/terms" className="hover:text-secondary transition-colors">
            Terms
          </Link>
          <span>•</span>
          <Link to="/privacy" className="hover:text-secondary transition-colors">
            Privacy
          </Link>
          <span>•</span>
          <Link to="/help" className="hover:text-secondary transition-colors">
            Help
          </Link>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        
        @keyframes slide-down {
          from {
            opacity: 0;
            transform: translateY(-30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }
        
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        .animate-slide-down {
          animation: slide-down 0.6s ease-out;
        }
        
        .animate-slide-up {
          animation: slide-up 0.6s ease-out;
        }
        
        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
        
        .animate-shake {
          animation: shake 0.4s ease-out;
        }
        
        .animate-scale-in {
          animation: scale-in 0.3s ease-out;
        }
        
        .delay-1000 {
          animation-delay: 1s;
        }
      `}</style>
    </div>
  )
}