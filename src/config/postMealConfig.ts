import rawConfig from '../../config/postMeal.yaml?raw'
import { parseAppConfig, type AppConfig } from './appConfig'

export const POST_MEAL_CONFIG: AppConfig = parseAppConfig(rawConfig)