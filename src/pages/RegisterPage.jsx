import React, { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  Phone,
  ArrowRight,
  Check,
  AlertCircle,
  Sparkles,
  Shield,
  Zap,
  CheckCircle,
  Circle,
  Chrome,
  Apple,
  Calendar,
} from 'lucide-react'
import Button from '../components/ui/Button.jsx'
import Input from '../components/ui/Input.jsx'
import Card from '../components/ui/Card.jsx'
import Badge from '../components/ui/Badge.jsx'
import { cn } from '../lib/utils.js'

export default function RegisterPage() {
  const navigate = useNavigate()
  
  // Multi-step state
  const [step, setStep] = useState(1) // 1: Personal, 2: Account, 3: Verify, 4: Success
  const totalSteps = 3

  // Form state
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false,
  })

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  // Password strength
  const [passwordStrength, setPasswordStrength] = useState({
    score: 0,
    label: 'Weak',
    color: 'error',
  })

  // Floating particles
  const [particles, setParticles] = useState([])

  useEffect(() => {
    const newParticles = Array.from({ length: 25 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      duration: Math.random() * 10 + 10,
      delay: Math.random() * 5,
    }))
    setParticles(newParticles)
  }, [])

  // Calculate password strength
  useEffect(() => {
    if (!formData.password) {
      setPasswordStrength({ score: 0, label: 'Weak', color: 'error' })
      return
    }

    let score = 0
    const password = formData.password

    // Length check
    if (password.length >= 8) score += 1
    if (password.length >= 12) score += 1

    // Character variety
    if (/[a-z]/.test(password)) score += 1
    if (/[A-Z]/.test(password)) score += 1
    if (/[0-9]/.test(password)) score += 1
    if (/[^a-zA-Z0-9]/.test(password)) score += 1

    // Determine strength
    let strength = { score: 0, label: 'Weak', color: 'error' }
    if (score <= 2) {
      strength = { score: 33, label: 'Weak', color: 'error' }
    } else if (score <= 4) {
      strength = { score: 66, label: 'Medium', color: 'warning' }
    } else {
      strength = { score: 100, label: 'Strong', color: 'success' }
    }

    setPasswordStrength(strength)
  }, [formData.password])

  // Validation for each step
  const validateStep = (currentStep) => {
    setError('')

    if (currentStep === 1) {
      if (!formData.fullName) {
        setError('Please enter your full name')
        return false
      }
      if (!formData.email || !formData.email.includes('@')) {
        setError('Please enter a valid email')
        return false
      }
      if (!formData.phone) {
        setError('Please enter your phone number')
        return false
      }
      if (!formData.dateOfBirth) {
        setError('Please enter your date of birth')
        return false
      }
    }

    if (currentStep === 2) {
      if (!formData.password || formData.password.length < 8) {
        setError('Password must be at least 8 characters')
        return false
      }
      if (formData.password !== formData.confirmPassword) {
        setError('Passwords do not match')
        return false
      }
      if (!formData.agreeToTerms) {
        setError('Please accept the terms and conditions')
        return false
      }
    }

    return true
  }

  // Handle next step
  const handleNext = () => {
    if (validateStep(step)) {
      if (step < totalSteps) {
        setStep(step + 1)
      } else {
        handleRegister()
      }
    }
  }

  // Handle registration
  const handleRegister = () => {
    setIsLoading(true)
    
    setTimeout(() => {
      setIsLoading(false)
      setSuccess(true)
      setStep(4)
      
      setTimeout(() => {
        navigate('/dashboard')
      }, 3000)
    }, 2000)
  }

  // Social registration
  const handleSocialRegister = (provider) => {
    alert(`${provider} registration coming soon!`)
  }

  // Progress percentage
  const progress = (step / totalSteps) * 100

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
        {/* Logo & Header */}
        <div className="text-center mb-8 animate-slide-down">
          <div className="w-20 h-20 bg-gradient-to-br from-accent-purple to-accent-blue rounded-3xl flex items-center justify-center mx-auto mb-4 animate-float shadow-2xl shadow-accent-purple/50">
            <Sparkles size={40} className="text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2 bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent">
            Create Account
          </h1>
          <p className="text-secondary">Join NeoWallet and start managing your finances</p>
        </div>

        {/* Progress Bar */}
        {step <= totalSteps && (
          <div className="mb-6 animate-slide-up">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-secondary">Step {step} of {totalSteps}</span>
              <span className="text-xs font-medium text-accent-purple">{Math.round(progress)}%</span>
            </div>
            <div className="h-2 bg-elevated rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-accent-purple to-accent-blue transition-all duration-500 ease-out rounded-full"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            
            {/* Step indicators */}
            <div className="flex items-center justify-between mt-4">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex flex-col items-center gap-2">
                  <div className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300",
                    step > s ? "bg-accent-purple text-white scale-110" :
                    step === s ? "bg-accent-purple text-white scale-110 ring-4 ring-accent-purple/30" :
                    "bg-elevated text-secondary"
                  )}>
                    {step > s ? <Check size={18} /> : s}
                  </div>
                  <span className={cn(
                    "text-xs transition-colors",
                    step >= s ? "text-white font-medium" : "text-secondary"
                  )}>
                    {s === 1 ? 'Personal' : s === 2 ? 'Account' : 'Verify'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Registration Form */}
        <Card className="p-8 backdrop-blur-xl bg-card/50 border-white/10 shadow-2xl animate-slide-up">
          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-error/10 border border-error/20 rounded-xl flex items-center gap-3 animate-shake">
              <AlertCircle size={20} className="text-error flex-shrink-0" />
              <p className="text-sm text-error">{error}</p>
            </div>
          )}

          {/* Step 1: Personal Information */}
          {step === 1 && (
            <div className="space-y-5 animate-fade-in">
              <div>
                <h3 className="text-lg font-bold text-white mb-1">Personal Information</h3>
                <p className="text-xs text-secondary">Tell us about yourself</p>
              </div>

              <Input
                label="Full Name"
                placeholder="John Doe"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                leftIcon={<User size={18} />}
                disabled={isLoading}
              />

              <Input
                label="Email Address"
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                leftIcon={<Mail size={18} />}
                disabled={isLoading}
              />

              <Input
                label="Phone Number"
                type="tel"
                placeholder="+1 (555) 123-4567"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                leftIcon={<Phone size={18} />}
                disabled={isLoading}
              />

              <Input
                label="Date of Birth"
                type="date"
                value={formData.dateOfBirth}
                onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                leftIcon={<Calendar size={18} />}
                disabled={isLoading}
              />
            </div>
          )}

          {/* Step 2: Account Security */}
          {step === 2 && (
            <div className="space-y-5 animate-fade-in">
              <div>
                <h3 className="text-lg font-bold text-white mb-1">Account Security</h3>
                <p className="text-xs text-secondary">Create a strong password</p>
              </div>

              <div>
                <Input
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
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
                  disabled={isLoading}
                />
                
                {/* Password Strength Indicator */}
                {formData.password && (
                  <div className="mt-3 space-y-2 animate-scale-in">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-secondary">Password Strength</span>
                      <Badge variant={passwordStrength.color} size="sm">
                        {passwordStrength.label}
                      </Badge>
                    </div>
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                      <div 
                        className={cn(
                          "h-full transition-all duration-500 rounded-full",
                          passwordStrength.color === 'error' ? 'bg-gradient-to-r from-red-500 to-pink-500' :
                          passwordStrength.color === 'warning' ? 'bg-gradient-to-r from-orange-500 to-yellow-500' :
                          'bg-gradient-to-r from-green-500 to-emerald-500'
                        )}
                        style={{ width: `${passwordStrength.score}%` }}
                      ></div>
                    </div>
                    
                    {/* Password Requirements */}
                    <div className="space-y-1 mt-3">
                      {[
                        { met: formData.password.length >= 8, label: 'At least 8 characters' },
                        { met: /[A-Z]/.test(formData.password), label: 'One uppercase letter' },
                        { met: /[a-z]/.test(formData.password), label: 'One lowercase letter' },
                        { met: /[0-9]/.test(formData.password), label: 'One number' },
                      ].map((req, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <div className={cn(
                            "w-4 h-4 rounded-full flex items-center justify-center transition-all",
                            req.met ? "bg-success/20" : "bg-white/5"
                          )}>
                            {req.met && <Check size={10} className="text-success" />}
                          </div>
                          <span className={cn(
                            "text-xs transition-colors",
                            req.met ? "text-success" : "text-secondary"
                          )}>
                            {req.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <Input
                label="Confirm Password"
                type={showConfirmPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                leftIcon={<Lock size={18} />}
                rightIcon={
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="text-secondary hover:text-white transition-colors"
                  >
                    {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                }
                disabled={isLoading}
              />

              {/* Terms and Conditions */}
              <label className="flex items-start gap-3 cursor-pointer group">
                <div className="relative mt-0.5">
                  <input
                    type="checkbox"
                    checked={formData.agreeToTerms}
                    onChange={(e) => setFormData({ ...formData, agreeToTerms: e.target.checked })}
                    className="sr-only"
                  />
                  <div className={cn(
                    "w-5 h-5 rounded-md border-2 transition-all",
                    formData.agreeToTerms 
                      ? "bg-accent-purple border-accent-purple" 
                      : "bg-elevated border-border group-hover:border-accent-purple"
                  )}>
                    {formData.agreeToTerms && <Check size={14} className="text-white m-auto" />}
                  </div>
                </div>
                <span className="text-sm text-secondary group-hover:text-white transition-colors flex-1">
                  I agree to the{' '}
                  <Link to="/terms" className="text-accent-purple hover:text-accent-blue">
                    Terms & Conditions
                  </Link>
                  {' '}and{' '}
                  <Link to="/privacy" className="text-accent-purple hover:text-accent-blue">
                    Privacy Policy
                  </Link>
                </span>
              </label>
            </div>
          )}

          {/* Step 3: Verification */}
          {step === 3 && (
            <div className="space-y-6 animate-fade-in text-center py-8">
              <div className="w-20 h-20 bg-gradient-to-br from-accent-blue/20 to-accent-purple/20 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                <Shield size={40} className="text-accent-blue" />
              </div>
              
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Verify Your Email</h3>
                <p className="text-sm text-secondary">
                  We've sent a verification code to<br />
                  <span className="text-white font-medium">{formData.email}</span>
                </p>
              </div>

              <div className="flex gap-3 justify-center">
                {[...Array(6)].map((_, i) => (
                  <input
                    key={i}
                    type="text"
                    maxLength={1}
                    className="w-12 h-14 bg-elevated border-2 border-border focus:border-accent-purple rounded-xl text-center text-xl font-bold text-white outline-none transition-all"
                    onInput={(e) => {
                      if (e.target.value && i < 5) {
                        e.target.nextElementSibling?.focus()
                      }
                    }}
                  />
                ))}
              </div>

              <p className="text-xs text-secondary">
                Didn't receive the code?{' '}
                <button className="text-accent-purple hover:text-accent-blue font-medium">
                  Resend
                </button>
              </p>
            </div>
          )}

          {/* Navigation Buttons */}
          {step <= totalSteps && (
            <div className="flex gap-3 mt-8">
              {step > 1 && (
                <Button
                  variant="secondary"
                  fullWidth
                  onClick={() => setStep(step - 1)}
                  disabled={isLoading}
                >
                  Back
                </Button>
              )}
              <Button
                fullWidth
                onClick={handleNext}
                loading={isLoading}
                rightIcon={step < totalSteps ? <ArrowRight size={18} /> : <Check size={18} />}
                className="bg-gradient-to-r from-accent-purple to-accent-blue hover:shadow-xl hover:shadow-accent-purple/50 hover:scale-[1.02]"
              >
                {step === totalSteps ? 'Create Account' : 'Continue'}
              </Button>
            </div>
          )}

          {/* Social Registration (Step 1 only) */}
          {step === 1 && (
            <>
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-white/10"></div>
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="px-4 bg-card text-secondary">Or sign up with</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => handleSocialRegister('Google')}
                  className="p-3 bg-elevated hover:bg-white/10 border border-border hover:border-accent-purple/30 rounded-xl transition-all hover:scale-105 flex items-center justify-center gap-2 group"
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
                  onClick={() => handleSocialRegister('Apple')}
                  className="p-3 bg-elevated hover:bg-white/10 border border-border hover:border-accent-purple/30 rounded-xl transition-all hover:scale-105 flex items-center justify-center gap-2 group"
                >
                  <Apple size={20} className="text-white" />
                  <span className="text-sm text-white">Apple</span>
                </button>
              </div>
            </>
          )}
        </Card>

        {/* Success State */}
        {step === 4 && success && (
          <div className="space-y-6 animate-scale-in text-center py-12">
            <Card className="p-8 backdrop-blur-xl bg-card/80 border-white/10">
              <div className="w-24 h-24 bg-gradient-to-br from-success/20 to-success/10 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
                <div className="w-16 h-16 bg-success rounded-full flex items-center justify-center">
                  <CheckCircle size={40} className="text-white" />
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-white mb-2">Welcome to NeoWallet! 🎉</h2>
                <p className="text-secondary mb-6">
                  Your account has been created successfully
                </p>
              </div>

              <div className="space-y-2 p-4 bg-elevated/50 rounded-xl mb-6">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-secondary">Account</span>
                  <span className="text-white font-medium">{formData.email}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-secondary">Status</span>
                  <Badge variant="success">Active</Badge>
                </div>
              </div>

              <p className="text-xs text-secondary">
                Redirecting to dashboard...
              </p>
            </Card>
          </div>
        )}

        {/* Login Link */}
        {step <= totalSteps && (
          <p className="text-center text-sm text-secondary mt-6 animate-fade-in">
            Already have an account?{' '}
            <Link
              to="/login"
              className="text-accent-purple hover:text-accent-blue transition-colors font-medium"
            >
              Sign in
            </Link>
          </p>
        )}

        {/* Footer Links */}
        {step <= totalSteps && (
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
        )}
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