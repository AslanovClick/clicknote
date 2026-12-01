<template>
  <div class="login">
    <div class="login__form">
        <div v-if="step == 0">
            <div class="login__content">
                <div class="login__logo">
                    <img src="img/logo.svg" alt="">
                </div>
                <div class="title">
                    <span>
                        Авторизация
                    </span>
                </div>
                <button class="auth_with_google" @click="login">
                    <img src="img/login/google.svg" alt="">
                    <span>
                        Войти с помощью Google
                    </span>
                </button>
            </div>
        </div>
        <div v-if="step == 1">
            <div class="login__content">
                <div class="login__logo">
                    <img src="img/logo.svg" alt="">
                </div>
                <div class="title left">
                    <span>
                        Выбери тип пользователя
                    </span>
                </div>
                <div class="login__types">

                    <label v-for="(checkbox, index) in checkboxes"
                        :key='checkbox+index' 
                        :ref="`checkbox${index}`" 
                        class="login__type"
                        @mouseup="setNewCheckbox(checkbox.value)">

                        <input type="checkbox" />
                        
                        <span>
                            {{ checkbox.text }}
                        </span>
                    </label>
                </div>

                <button class="login__button"
                    @click="addUserRole"
                    >
                    <span>
                        Сохранить
                    </span>
                </button>
            </div>
        </div>
    </div>
    <div class="login__bg">
        <div class="login__bg_item">
            <video src="video/hd-compress.mp4" alt="" muted="" autoplay="" loop="" playsinline=""></video>
        </div>
        <div class="login__bg_text">
            <img src="img/login/bg_text.svg" alt="">
            <img src="img/login/bg_text.svg" alt="">
            <img src="img/login/bg_text.svg" alt="">
        </div>
    </div>
  </div>
</template>

<script>
import { googleTokenLogin } from "vue3-google-login"

export default {
    data() {
        return {
            token: String,

            step: 0,

            checkboxes: [
                // {
                //     text: 'Админ',
                //     value: 'ROLE_EXECUTOR',
                //     url: '/admin'
                // },
                {
                    text: 'Исполнитель',
                    value: 'ROLE_EXECUTOR',
                    // url: '/executor'
                },
                {
                    text: 'Менеджер',
                    value: 'ROLE_MANAGER',
                    // url: '/manager'
                }
            ],

            selectedCheckbox: ''
        }
    },

    created() {
        this.checkToken()
    },

    methods: {
        seePassword() {
            this.$refs.password.type = this.$refs.password.type == 'password' ? 'text' : 'password';
        },

        openRollesStep() {
            this.step++;
        },

        checkToken() {
            const AUTH_TOKEN = localStorage.getItem('X-AUTH-TOKEN');

            if (AUTH_TOKEN) {
                this.$router.push('/')
            }
        },
        
        login() {
            googleTokenLogin().then((response) => {
                this.$store.dispatch('login', { googleAuthToken: response.access_token }).then(() => {

                    this.$store.dispatch('getUser').then((data) => {

                        // console.log(data);
                        if (data.user.role) {
                            localStorage.setItem('ROLE', data.user.role)
                            this.checkToken()
                        } else {
                            this.openRollesStep()
                        }
                    })

                })
            })
        },

        checkboxesReset() {
            for(let i = 0; i <= this.checkboxes.length; i++) {
                const checkbox = this.$refs[`checkbox${i}`];
                if (checkbox) {
                    checkbox[0].querySelector('input').checked = false
                }
            }
        },

        setNewCheckbox(checkboxValue) {
            this.checkboxesReset();
            this.selectedCheckbox = this.checkboxes.filter(c => c.value === checkboxValue)[0];
        },

        addUserRole() {
            const roleName = this.selectedCheckbox.value;
            // const roleUrl = this.selectedCheckbox.url;

            this.$store.dispatch('addUserRole', { roleName }).then(() => {
                this.$store.dispatch('getUser').then((data) => {
                    if (data.user.role) {
                        localStorage.setItem('ROLE', data.user.role)
                        this.checkToken()
                    } else {
                        console.log('addUserRole error');
                    }
                })
            })
        }
    }
}
</script>

<style lang='scss' scoped>
.auth_with_google {
    width: 100%;
    font-family: 'Montserrat';
    font-style: normal;
    font-weight: 500;
    color: #383838;
    background: #F7F7F7;
    border-radius: em(15);
    padding: em(14) em(20);
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background .15s ease-in-out;
    border: 0;
    cursor: pointer;
    font-size: 1em;

    & img {
        width: em(20);
        height: em(20);
        margin-right: em(8);
    }

    & span {
        font-size: em(16);
        line-height: em(20, 16);
    }

    &:hover {
        background: #ebebeb;
    }

    @media (max-width: 768px) {
        & span {
            font-size: .7em;
        }
    }
    
    @media (max-width: 500px) {
        & span {
            font-size: .9em;
        }
    }
    
    @media (orientation: portrait) {
        padding-right: em(10);
        padding-left: em(10);
    }
}

.title {
    font-family: 'Montserrat';
    font-style: normal;
    font-weight: 700;
    display: flex;
    color: #383838;
    margin-bottom: em(24);

    & span {
        font-size: em(24);
        line-height: em(29, 24);
    }

    &.left {
        justify-content: flex-start;
    }
    
    @media (orientation: portrait) {
        justify-content: center;
    }

    @media (max-width: 500px) {
        & span {
            font-size: em(18);
        }
    }
}

.login {
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'Montserrat';
    font-style: normal;
    font-weight: 500;
    font-size: em(14);
    line-height: em(17);
    text-align: center;
    color: #AEAEAE;
    width: 100%;
    height: 100vh;

    &__content {
        max-width: 83%;
        width: em(496);
        height: auto;
        background: #FFFFFF;
        box-shadow: em(31) em(45) em(35) rgba(125, 130, 141, 0.03), em(14) em(20) em(24) rgba(155, 161, 174, 0.04);
        border-radius: em(25);
        margin: auto;
        padding: em(48);
    }

    &__form {
        width: 50%;
    }

    &__types {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
    }

    &__type {
        position: relative;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: flex-start;

        &:first-child {
            margin-bottom: em(24);
        }

        & input {
            z-index: -9;
            position: relative;
        }

        & span {
            font-family: 'Montserrat';
            font-style: normal;
            font-weight: 500;
            font-size: em(16);
            line-height: 100%;
            color: #383838;
        }

        & span::before {
            position: absolute;
            content: '';
            background: #FF1923;
            left: em(5);
            top: 50%;
            transform: translate(0, -50%);
            width: em(8);
            height: em(8);
            border-radius: 50%;
            z-index: 4;
            opacity: 0;
        }

        & span::after {
            position: absolute;
            content: '';
            background: #FFFFFF;
            border: em(1) solid #ECECEC;
            left: 0;
            top: 50%;
            transform: translate(0, -50%);
            width: em(16);
            height: em(16);
            border-radius: 50%;
        }

        & input[type="checkbox"]:checked ~ span {
            &::before {
                opacity: 1;
            }
        }

        &:hover {
            & span::after {
                border-color: #ccc;
            }    
        }
    }

    &__button {
        font-family: 'Montserrat';
        font-style: normal;
        font-weight: 600;
        color: #F7F7F7;
        padding: em(12) em(20);
        width: 100%;
        background: #FF381D;
        border-radius: em(15);
        border: 0;
        margin-top: em(30);
        cursor: pointer;
        transition: background .15s ease-in-out;

        &:hover {
            background: rgba(255, 56, 29, .8);
        }

        & span {
            font-size: em(16);
            line-height: em(20);
        }
    }

    &__bg {
        width: 50%;
        position: relative;
        height: 100vh;
        overflow: hidden;
    }

    &__bg_item {
        width: 100%;
        height: 100%;
        display: flex;
        justify-content: center;
        align-items: flex-end;
        position: absolute;
        top: 0;
        right: 0;
        bottom: 0;
        overflow: hidden;
        border-radius: 0 0 0 em(250);

        & picture {
            width: 100%;
            height: 100%;
        }
        & img {
            width: 100%;
        }

        & video {
            height: 100%;
            max-width: unset;
        }
    }

    &__bg_text {
        position: absolute;
        top: 0;
        left: 50%;
        bottom: 0;
        transform: translate(-50%, 0);
        display: flex;
        flex-direction: column;

        animation: bgTextAnimate 24s linear infinite;

        & img {
            height: auto;
            width: 27em;
            // height: 100vh;
            // width: auto;
            max-height: unset;
            max-width: unset;
        }

        @keyframes bgTextAnimate {
            0% {
                transform: translate(-50%, 0);
            }
            100% {
                // transform: translate(-50%, -122%);
                transform: translate(-50%, -83.5em);
            }
        }
    }

    @media (min-width: 500px) and (orientation: landscape) {
        &__logo {
            display: none;
        }
    }

    @media (orientation: portrait) {
        @media (max-width: 1080px) {
            &__logo {
                display: block;
                width: em(190);
                margin: 0 auto em(36) auto;
            }
    
            &__form {
                width: 90%;
                position: relative;
                z-index: 2;
            }
    
            &__content {
                width: 100%;
                max-width: 371px;
                text-align: center;
                padding: em(44) em(30) em(30);
            }
    
            &__bg {
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                width: 100%;
                display: block;
                z-index: 0;
                border-radius: 0;
    
                &_img {
                    width: 100%;
                    height: 100%;
                    & img {
                        width: 100%;
                        height: 100%;
                        max-width: unset;
                        max-height: unset;
                    }
                }
            }
    
            &__bg_item {
                border-radius: 0;
            }
    
            &__bg_text {
                & img {
                    width: 14em;
                }
            }

            &__button {
                padding: em(16);
                border-radius: em(18);
            }
        }

        @media (max-width: 500px) {
            
        }
    }
}
</style>