import { supabase } from './client';
import { projectId, publicAnonKey } from './info';

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  created_at: string;
  order_count: number;
  total_spent: number;
}

export interface AuthResponse {
  success: boolean;
  user?: AuthUser;
  error?: string;
  accessToken?: string;
}

const API_BASE = `https://${projectId}.supabase.co/functions/v1/make-server-2f2b4544`;

export class AuthService {
  static async signUp(email: string, password: string, name: string): Promise<AuthResponse> {
    try {
      const response = await fetch(`${API_BASE}/auth/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`
        },
        body: JSON.stringify({ email, password, name })
      });

      const data = await response.json();

      if (!response.ok) {
        return { success: false, error: data.error };
      }

      // After successful signup, sign in the user
      const signInResult = await this.signIn(email, password);
      return signInResult;
    } catch (error) {
      console.error('Signup error:', error);
      return { success: false, error: 'Failed to create account' };
    }
  }

  static async signIn(email: string, password: string): Promise<AuthResponse> {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        console.error('Sign in error:', error);
        return { success: false, error: error.message };
      }

      if (!data.session?.access_token) {
        return { success: false, error: 'No access token received' };
      }

      // Get user profile from our backend
      const profileResult = await this.getUserProfile(data.session.access_token);
      
      return {
        success: true,
        user: profileResult.profile,
        accessToken: data.session.access_token
      };
    } catch (error) {
      console.error('Sign in error:', error);
      return { success: false, error: 'Failed to sign in' };
    }
  }

  static async signOut(): Promise<void> {
    try {
      await supabase.auth.signOut();
      localStorage.removeItem('dough_art_user');
      localStorage.removeItem('dough_art_token');
    } catch (error) {
      console.error('Sign out error:', error);
    }
  }

  static async getCurrentSession(): Promise<AuthResponse> {
    // In demo mode, disable auth backend calls
    // Backend integration can be enabled by uncommenting the code below
    
    /*
    try {
      const { data, error } = await supabase.auth.getSession();

      if (error || !data.session) {
        return { success: false, error: 'No active session' };
      }

      // Try to get profile from backend, but don't fail if offline
      try {
        const profileResult = await this.getUserProfile(data.session.access_token);
        
        return {
          success: true,
          user: profileResult.profile,
          accessToken: data.session.access_token
        };
      } catch (profileError) {
        console.log('Could not fetch profile from backend, using session data');
        // Fallback to basic user info from session
        return {
          success: true,
          user: {
            id: data.session.user.id,
            email: data.session.user.email || '',
            name: data.session.user.user_metadata?.name || 'User',
            created_at: data.session.user.created_at || new Date().toISOString(),
            order_count: 0,
            total_spent: 0
          },
          accessToken: data.session.access_token
        };
      }
    } catch (error) {
      console.error('Session check error:', error);
      return { success: false, error: 'Failed to check session' };
    }
    */
    
    // Demo mode - no active sessions
    return { success: false, error: 'Demo mode - authentication disabled' };
  }

  static async getUserProfile(accessToken: string): Promise<{ profile?: AuthUser; error?: string }> {
    try {
      const response = await fetch(`${API_BASE}/auth/profile`, {
        headers: {
          'Authorization': `Bearer ${accessToken}`
        }
      });

      const data = await response.json();

      if (!response.ok) {
        return { error: data.error };
      }

      return { profile: data.profile };
    } catch (error) {
      console.error('Profile fetch error:', error);
      return { error: 'Failed to fetch profile' };
    }
  }

  static async signInWithGoogle(): Promise<AuthResponse> {
    try {
      // Do not forget to complete setup at https://supabase.com/docs/guides/auth/social-login/auth-google
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
      });

      if (error) {
        console.error('Google sign in error:', error);
        return { success: false, error: error.message };
      }

      // The actual user data will be available after redirect
      return { success: true };
    } catch (error) {
      console.error('Google sign in error:', error);
      return { success: false, error: 'Failed to sign in with Google' };
    }
  }

  // Local storage helpers
  static saveUserSession(user: AuthUser, accessToken: string): void {
    localStorage.setItem('dough_art_user', JSON.stringify(user));
    localStorage.setItem('dough_art_token', accessToken);
  }

  static getUserSession(): { user: AuthUser; accessToken: string } | null {
    try {
      const userStr = localStorage.getItem('dough_art_user');
      const token = localStorage.getItem('dough_art_token');
      
      if (!userStr || !token) return null;
      
      return {
        user: JSON.parse(userStr),
        accessToken: token
      };
    } catch {
      return null;
    }
  }

  static clearUserSession(): void {
    localStorage.removeItem('dough_art_user');
    localStorage.removeItem('dough_art_token');
  }
}