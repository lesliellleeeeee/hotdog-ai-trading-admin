<template>
  <div class="login">
    <div class="login__bg">
      <div class="login__grid" />
      <div class="login__glow login__glow--a" />
      <div class="login__glow login__glow--b" />
      <div class="login__glow login__glow--c" />
    </div>

    <div class="login__card">
      <div class="login__brand">
        <img class="brandLogoImg" src="../assets/hotdog-logo.svg" alt="HOTDOG" />
        <div class="login__brandText">
          <div class="login__brandName">HOTDOG</div>
          <div class="login__brandSub">{{ APP_NAME }}</div>
        </div>
      </div>

      <div class="login__form">
        <label class="field">
          <div class="field__label">账号</div>
          <input
            class="input"
            v-model.trim="form.username"
            placeholder="请输入账号"
            autocomplete="username"
            @input="error = null"
          />
        </label>

        <label class="field">
          <div class="field__label">密码</div>
          <input
            class="input"
            v-model="form.password"
            placeholder="请输入密码"
            type="password"
            autocomplete="current-password"
            @input="error = null"
          />
        </label>

        <div class="login__row">
          <label class="check">
            <input v-model="remember" type="checkbox" />
            <span>记住登录状态</span>
          </label>
          <div class="login__hint">mock 登录</div>
        </div>

        <div v-if="error" class="alert alert--danger" role="alert">
          <span>{{ error }}</span>
        </div>

        <button class="btn btn-primary btn-lg" type="button" :disabled="submitting" @click="onLogin">登录进入后台</button>

        <div class="login__accounts">
          <button v-for="t in tips" :key="t.username" type="button" class="accountPill" @click="fillAccount(t.username)">
            <span class="accountPill__user">{{ t.username }}</span>
            <el-tag type="success" size="small">{{ t.role }}</el-tag>
          </button>
        </div>
      </div>

      <div class="login__footer">© {{ year }} HOTDOG · 内部系统 · 数据仅用于演示</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { APP_NAME, mockAuthAccounts } from '../mock/data'

const router = useRouter()
const form = reactive({ username: 'admin', password: '123456' })
const remember = ref(true)
const error = ref<string | null>(null)
const submitting = ref(false)
const year = new Date().getFullYear()

const tips = computed(() => mockAuthAccounts.map((a) => ({ username: a.username, role: '超级管理员' })))

function fillAccount(username: string) {
  form.username = username
  form.password = '123456'
  error.value = null
}

function onLogin() {
  if (submitting.value) return
  submitting.value = true
  const hit = mockAuthAccounts.find((a) => a.username === form.username && a.password === form.password)
  if (!hit) {
    error.value = '账号或密码错误'
    submitting.value = false
    return
  }
  const payload = JSON.stringify({ username: hit.username, role: hit.role })
  if (remember.value) {
    localStorage.setItem('hotdog_admin_user', payload)
    sessionStorage.removeItem('hotdog_admin_user')
  } else {
    sessionStorage.setItem('hotdog_admin_user', payload)
    localStorage.removeItem('hotdog_admin_user')
  }
  submitting.value = false
  router.replace('/dashboard')
}
</script>
