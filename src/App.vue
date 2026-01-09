<template>
    <div>
      <View/>
      <hr>
      <Controller/>
    </div>
    <!-- Element is work or not -->
    <div v-show="Elementtest">
      <el-button>
        test
      </el-button>
    </div>
    <!-- testCss is work or not -->
    <div v-show="Csstest">
      <p id="Start">
        test
      </p>
    </div>
</template>

<script setup>
import View from './view/View.vue'
import Controller from './controller/NavController.vue'
//测试Element
const Elementtest = false
const Csstest = false
</script>

<style>
@import './css/App.css'
</style>