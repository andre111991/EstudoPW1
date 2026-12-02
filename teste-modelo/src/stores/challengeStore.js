import { defineStore } from 'pinia'
import * as api from "@/api/api.js"

const API_URL = "http://localhost:3000"

export const useChallengeStore = defineStore('challengeStore', {

    state: () => ({

        challenges:[]

    }),

    getters: {

        listarDesafios: (state) => {
            return state.challenges
        }, 

        desafiosDesbloqueados: (state) => {
            return state.challenges.filter(challenge => challenge.unlocked === true)
        },

        numeroDesafiosDesbloqueados(){
            return this.desafiosDesbloqueados.length
        },

        numeroTotalPontos(){
            return this.desafiosDesbloqueados.reduce((acc,challenge) => acc + challenge.points, 0)
        },
    },

    actions:{

        async carregarDesafios(){
            try{
                this.challenges = await api.get(API_URL, "challenges")

            }catch(error){
                throw error
            }
        },

        async desbloquearDesafio(id){
            try{
                
                await api.patch(API_URL, `challenges/${id}`, {unlocked:true})
                const desafioDesbloqueado = this.challenges.find(c => c.id ===id)
                if (desafioDesbloqueado){
                    desafioDesbloqueado.unlocked = true
                }

            }catch(error){
                throw error
            }

        }

    },
 
})
