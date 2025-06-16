import { Request, Response, NextFunction} from 'express';
import { Service, Inject } from 'typedi';
import { Logger } from 'winston';
import  CustomResponse from '../utils/shared/CustomResponse'


@Service()
export class OauthController{
    constructor(
        @Inject ('logger') private logger: Logger
    ){}

    public login = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
        try{
            this.logger.info("Google oauth endpoint hit");
            next()
        }catch(error){
            next(error);
        }
    }

    public redirect = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
        const customResponse = new CustomResponse(res);
        try{
            if(!req.user){
                this.logger.error("Req.user body does not exist")
                return customResponse.notFound(404, 'User data not found');
            }else{
                this.logger.info("Successfully logged in user")
                return customResponse.success(200,"Successfully retrieved user data", req.user)
            }
        }catch(error){
            next(error);
        }
    }
}

