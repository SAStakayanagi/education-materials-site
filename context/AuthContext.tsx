'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '@/types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (email: string, password: string, name: string, institutionId: string) => Promise<boolean>;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// モックユーザーデータ
const mockUsers: User[] = [
  {
    id: 'user001',
    email: 'tanaka@sakura-es.tokyo.jp',
    name: '田中 太郎',
    institutionId: 'inst001',
    role: 'admin',
    createdAt: new Date('2023-04-01'),
  },
  {
    id: 'user002',
    email: 'sato@midori-es.osaka.jp',
    name: '佐藤 花子',
    institutionId: 'inst002',
    role: 'teacher',
    createdAt: new Date('2023-05-15'),
  },
];

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  // ローカルストレージから初期化
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // ユーザー変更時にローカルストレージに保存
  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }, [user]);

  const login = async (email: string, password: string): Promise<boolean> => {
    // モック認証: 任意のメールアドレスとパスワード "password" を受け入れる
    await new Promise((resolve) => setTimeout(resolve, 500)); // 擬似的な遅延

    const existingUser = mockUsers.find((u) => u.email === email);

    if (password === 'password') {
      if (existingUser) {
        setUser(existingUser);
      } else {
        // 新規ユーザーを作成
        const newUser: User = {
          id: `user${Date.now()}`,
          email,
          name: email.split('@')[0],
          institutionId: 'inst001',
          role: 'teacher',
          createdAt: new Date(),
        };
        setUser(newUser);
      }
      return true;
    }

    return false;
  };

  const logout = () => {
    setUser(null);
  };

  const register = async (
    email: string,
    password: string,
    name: string,
    institutionId: string
  ): Promise<boolean> => {
    // モック登録
    await new Promise((resolve) => setTimeout(resolve, 500)); // 擬似的な遅延

    const newUser: User = {
      id: `user${Date.now()}`,
      email,
      name,
      institutionId,
      role: 'teacher',
      createdAt: new Date(),
    };

    setUser(newUser);
    return true;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        register,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
